import axios from "axios"
import { AxiosResponse } from "axios";

/**
 * Deletes a backup from a server
 * @param {string} host - The Pterodactyl panel host URL
 * @param {string} apikey - The API key for authentication
 * @param {string} identifier - The server identifier
 * @param {string} uuid - The backup UUID to delete
 * @returns {Promise<string|undefined>} Success message or undefined on error
 */
export async function DeleteBackup(host: string, apikey: string, identifier: string, uuid: string) {
	apikey = apikey.replace(" ", "").replace("Bearer", "")
	var options = {
		headers: {
			Accept: "application/json",
            Authorization: `Bearer ${apikey}`
		}
	};
	
	axios.delete(`${host}/api/client/servers/${identifier}/backups/${uuid}`, options)
	.then((res: AxiosResponse) => {
		let statusCode = res.request.res.statusCode
		if (statusCode == 204) {
		return `Sucessful backup deleted with identifier: ${uuid}`
		} else return console.log(`Someting went wrong!${statusCode ? `\nStatus Code: ${statusCode}` : ""}`);
	})
	.catch(e => console.log(e));
};