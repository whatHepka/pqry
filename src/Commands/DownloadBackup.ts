import axios from "axios"
import { AxiosResponse } from "axios";

/**
 * Gets a download URL for a server backup
 * @param {string} host - The Pterodactyl panel host URL
 * @param {string} apikey - The API key for authentication
 * @param {string} identifier - The server identifier
 * @param {string} uuid - The backup UUID
 * @returns {Promise<string|undefined>} Download URL or undefined on error
 */
export async function DownloadBackup(host: string, apikey: string, identifier: string, uuid: string) {
	apikey = apikey.replace(" ", "").replace("Bearer", "")
	var options = {
		headers: {
			Accept: "application/json",
            Authorization: `Bearer ${apikey}`
		}
	};
	
	return axios(`${host}/api/client/servers/${identifier}/backups/${uuid}/download`, options)
	.then((res: AxiosResponse) => {
		let statusCode = res.request.res.statusCode
		if (statusCode == 200) {
			var link = res.data.attributes.url;
			return link;
		} else return console.log(`Someting went wrong!${statusCode ? `\nStatus Code: ${statusCode}` : ""}`);
	})
	.catch(e => console.log(e));
};