import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, transactions, deployedContracts, InsertTransaction, InsertDeployedContract } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Adiciona uma nova transação ao banco de dados
 */
export async function addTransaction(data: InsertTransaction): Promise<void> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot add transaction: database not available");
    return;
  }

  try {
    await db.insert(transactions).values(data);
  } catch (error) {
    console.error("[Database] Failed to add transaction:", error);
    throw error;
  }
}

/**
 * Recupera transações de um usuário
 */
export async function getUserTransactions(userId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get transactions: database not available");
    return [];
  }

  try {
    const result = await db
      .select()
      .from(transactions)
      .where(eq(transactions.userId, userId))
      .orderBy(desc(transactions.createdAt));
    return result;
  } catch (error) {
    console.error("[Database] Failed to get transactions:", error);
    return [];
  }
}

/**
 * Recupera transações por endereço de contrato
 */
export async function getContractTransactions(contractAddress: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get contract transactions: database not available");
    return [];
  }

  try {
    const result = await db
      .select()
      .from(transactions)
      .where(eq(transactions.contractAddress, contractAddress))
      .orderBy(desc(transactions.createdAt));
    return result;
  } catch (error) {
    console.error("[Database] Failed to get contract transactions:", error);
    return [];
  }
}

/**
 * Adiciona um contrato deployado
 */
export async function addDeployedContract(data: InsertDeployedContract): Promise<void> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot add deployed contract: database not available");
    return;
  }

  try {
    await db.insert(deployedContracts).values(data);
  } catch (error) {
    console.error("[Database] Failed to add deployed contract:", error);
    throw error;
  }
}

/**
 * Recupera contratos deployados de um usuário
 */
export async function getUserDeployedContracts(userId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get deployed contracts: database not available");
    return [];
  }

  try {
    const result = await db
      .select()
      .from(deployedContracts)
      .where(eq(deployedContracts.userId, userId))
      .orderBy(desc(deployedContracts.createdAt));
    return result;
  } catch (error) {
    console.error("[Database] Failed to get deployed contracts:", error);
    return [];
  }
}

/**
 * Recupera um contrato pelo endereço
 */
export async function getContractByAddress(contractAddress: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get contract: database not available");
    return undefined;
  }

  try {
    const result = await db
      .select()
      .from(deployedContracts)
      .where(eq(deployedContracts.contractAddress, contractAddress))
      .limit(1);
    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Failed to get contract:", error);
    return undefined;
  }
}
