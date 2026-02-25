// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title DataRegistry
 * @dev Contrato educacional para demonstrar registro de dados na blockchain
 * Permite que usuários registrem dados (ex: "Produto enviado") de forma permanente
 */
contract DataRegistry {
    
    // Estrutura para armazenar dados registrados
    struct DataEntry {
        address registeredBy;
        string data;
        uint256 timestamp;
        uint256 blockNumber;
    }
    
    // Array para armazenar todos os registros
    DataEntry[] public entries;
    
    // Mapeamento para contar registros por endereço
    mapping(address => uint256) public entriesCount;
    
    // Evento disparado quando dados são registrados
    event DataRegistered(
        address indexed registeredBy,
        string data,
        uint256 indexed entryIndex,
        uint256 timestamp
    );
    
    /**
     * @dev Registra dados na blockchain
     * @param _data String contendo os dados a serem registrados (ex: "Produto enviado")
     */
    function registerData(string memory _data) public {
        require(bytes(_data).length > 0, "Dados nao podem estar vazios");
        require(bytes(_data).length <= 256, "Dados muito longos (maximo 256 caracteres)");
        
        DataEntry memory newEntry = DataEntry({
            registeredBy: msg.sender,
            data: _data,
            timestamp: block.timestamp,
            blockNumber: block.number
        });
        
        entries.push(newEntry);
        entriesCount[msg.sender]++;
        
        emit DataRegistered(
            msg.sender,
            _data,
            entries.length - 1,
            block.timestamp
        );
    }
    
    /**
     * @dev Retorna o número total de registros
     */
    function getTotalEntries() public view returns (uint256) {
        return entries.length;
    }
    
    /**
     * @dev Retorna um registro específico pelo índice
     */
    function getEntry(uint256 _index) public view returns (DataEntry memory) {
        require(_index < entries.length, "Indice invalido");
        return entries[_index];
    }
    
    /**
     * @dev Retorna os últimos N registros
     */
    function getRecentEntries(uint256 _count) public view returns (DataEntry[] memory) {
        uint256 total = entries.length;
        uint256 start = total > _count ? total - _count : 0;
        uint256 length = total - start;
        
        DataEntry[] memory result = new DataEntry[](length);
        for (uint256 i = 0; i < length; i++) {
            result[i] = entries[start + i];
        }
        return result;
    }
    
    /**
     * @dev Retorna todos os registros de um endereço específico
     */
    function getEntriesByAddress(address _address) public view returns (DataEntry[] memory) {
        uint256 count = entriesCount[_address];
        DataEntry[] memory result = new DataEntry[](count);
        uint256 resultIndex = 0;
        
        for (uint256 i = 0; i < entries.length; i++) {
            if (entries[i].registeredBy == _address) {
                result[resultIndex] = entries[i];
                resultIndex++;
            }
        }
        return result;
    }
}
