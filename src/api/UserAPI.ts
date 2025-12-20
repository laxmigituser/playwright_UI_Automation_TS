export class UserAPI{
    constructor(private apiClient: any){}

    async getUser(userId: number){
        const response = await this.apiClient.get(`/posts/${userId}`);
        console.log('API Response Status: ' + await response.status());
        return await response.json();
    }

    async createUser(userData: any){
        const response = this.apiClient.post('/users', userData);
        return await response.json;
    }
}