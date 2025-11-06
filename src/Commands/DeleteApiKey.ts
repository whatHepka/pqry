import axios from "axios"
import { AxiosResponse } from "axios";

/**
 * Deletes an API key from the Pterodactyl panel
 * @param {string} host - The Pterodactyl panel host URL
 * @param {string} apikey - The API key for authentication
 * @param {string} identifier - The API key identifier to delete
 * @returns {Promise<string|undefined>} Success message or undefined on error
 */
export async function DeleteApiKey(host: string, apikey: string, identifier: string) {
	apikey = apikey.replace(" ", "").replace("Bearer", "")
	var options = {
		headers: {
			Accept: "application/json",
            Authorization: `Bearer ${apikey}`
		}
	};
	
	axios.delete(`${host}/api/client/account/api-keys/${identifier}`, options)
	.then((res: AxiosResponse) => {
		let statusCode = res.request.res.statusCode
		if (statusCode == 204) {
		return `Sucessful deleted api key with identifier: ${identifier}`
		} else return console.log(`Someting went wrong!${statusCode ? `\nStatus Code: ${statusCode}` : ""}`);
	})
	.catch(e => console.log(e));
};