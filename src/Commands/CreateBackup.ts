import axios from "axios"
import { AxiosResponse } from "axios";
import { Backup } from "./../Objects/Backup.js";

/**
 * Creates a new backup for a server
 * @param {string} host - The Pterodactyl panel host URL
 * @param {string} apikey - The API key for authentication
 * @param {string} identifier - The server identifier
 * @returns {Promise<Backup|undefined>} The created Backup object or undefined on error
 */
export async function CreateBackup(host: string, apikey: string, identifier: string) {
	apikey = apikey.replace(" ", "").replace("Bearer", "")
	var options = {
		headers: {
			Accept: "application/json",
			'Content-Type': 'application/json',
            Authorization: `Bearer ${apikey}`
		}
	};
	
	return axios.post(`${host}/api/client/servers/${identifier}/backups`, options, options)
	.then((res: AxiosResponse) => {
		let statusCode = res.request.res.statusCode;
		if (statusCode == 200) {
		var backup = res.data.attributes
		backup.host = host;
		backup.apikey = apikey;
		backup.identifier = identifier;
		return new Backup(backup);
		} return console.log(`Someting went wrong!${statusCode ? `\nStatus Code: ${statusCode}` : ""}`);
	})
	.catch(e => console.log(e));
};