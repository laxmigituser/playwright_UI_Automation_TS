import { APIRequestContext, request } from "@playwright/test";

export class ApiClient {
    private api!: APIRequestContext;

     async init(baseURL: string, headers: Record<string, string> = {}){
        this.api = await request.newContext({baseURL, extraHTTPHeaders: headers}); 
    }

    async get(url: string){
        return await (this.api).get(url);
    }

    async post(url: string, data: any){
        return await (this.api).post(url, {data});
    }

    async put(url: string, data: any){
        return await (this.api).put(url, {data});
    }

    async delete(url: string){
        return await (this.api).delete(url);
    }

}