CREATE TABLE `deployedContracts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`contractAddress` varchar(42) NOT NULL,
	`contractName` varchar(128) NOT NULL,
	`network` varchar(64) NOT NULL,
	`deploymentHash` varchar(66) NOT NULL,
	`abi` text NOT NULL,
	`bytecode` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `deployedContracts_id` PRIMARY KEY(`id`),
	CONSTRAINT `deployedContracts_contractAddress_unique` UNIQUE(`contractAddress`)
);
--> statement-breakpoint
CREATE TABLE `transactions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`transactionHash` varchar(66) NOT NULL,
	`contractAddress` varchar(42) NOT NULL,
	`functionName` varchar(64) NOT NULL,
	`dataRegistered` text,
	`blockNumber` int,
	`gasUsed` varchar(64),
	`status` enum('pending','success','failed') NOT NULL DEFAULT 'pending',
	`network` varchar(64) NOT NULL,
	`userAddress` varchar(42) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `transactions_id` PRIMARY KEY(`id`),
	CONSTRAINT `transactions_transactionHash_unique` UNIQUE(`transactionHash`)
);
--> statement-breakpoint
ALTER TABLE `deployedContracts` ADD CONSTRAINT `deployedContracts_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `transactions` ADD CONSTRAINT `transactions_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;