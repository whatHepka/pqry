import { DownloadBackup } from "./../Commands/DownloadBackup.js";
import { DeleteBackup } from "./../Commands/DeleteBackup.js";

/**
 * Represents a server backup in Pterodactyl
 * @class Backup
 */
export class Backup {
	/** The unique UUID of the backup */
	uuid: string;
	/** Whether the backup completed successfully */
	is_successful: boolean;
	/** Whether the backup is locked from deletion */
	is_locked: boolean;
	/** The name of the backup */
	name: string;
	/** Array of file patterns that were ignored in the backup */
	ignored_files: string[];
	/** The checksum of the backup file */
	checksum: string;
	/** The size of the backup in bytes */
	bytes: number;
	/** Timestamp of when the backup was created */
	created_at: string;
	/** Timestamp of when the backup was completed */
	completed_at: string;
	/** The server identifier this backup belongs to */
	identifier: string;
	/** The Pterodactyl panel host URL */
	host: string;
	/** The API key for authentication */
	apikey: string;

	/**
	 * Creates a new Backup instance
	 * @param {Object} data - Backup data object
	 * @param {string} data.uuid - The unique UUID
	 * @param {boolean} data.is_successful - Whether the backup completed successfully
	 * @param {boolean} data.is_locked - Whether the backup is locked
	 * @param {string} data.name - The backup name
	 * @param {string[]} data.ignored_files - Array of ignored file patterns
	 * @param {string} data.checksum - The backup checksum
	 * @param {number} data.bytes - The backup size in bytes
	 * @param {string} data.created_at - Creation timestamp
	 * @param {string} data.completed_at - Completion timestamp
	 * @param {string} data.identifier - The server identifier
	 * @param {string} data.host - The panel host URL
	 * @param {string} data.apikey - The API key for authentication
	 */
	constructor (data: {
		uuid: string,
		is_successful: boolean,
		is_locked: boolean,
		name: string,
		ignored_files: string[],
		checksum: string,
		bytes: number,
		created_at: string,
		completed_at: string,
		identifier: string,
		host: string,
		apikey: string,
	}) {
		this.uuid = data.uuid;
		this.is_successful = data.is_successful;
		this.is_locked = data.is_locked;
		this.name = data.name;
		this.ignored_files = data.ignored_files;
		this.checksum = data.checksum;
		this.bytes = data.bytes;
		this.created_at = data.created_at;
		this.completed_at = data.completed_at;
		this.identifier = data.identifier;
		this.host = data.host;
		this.apikey = data.apikey;
	}

	/**
	 * Deletes this backup
	 * @returns {Promise<string>} Success message
	 */
	async delete() {
		return await DeleteBackup(this.host, this.apikey, this.identifier, this.uuid)
	}
};