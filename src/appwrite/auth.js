import conf from '../config/config.js';
import { Client, Account, ID ,} from "appwrite";

export class AuthService {
    client = new Client();
    account;

    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl) 
            .setProject(conf.projectId);  
            
        this.account = new Account(this.client);

    }
    async createAccount(email, password,name){
    
        try{
            const user = await this.account.create({
                userId: ID.unique(), 
                email:email, 
                password:password,
                name:name
            });
            if(user){
            return this.login(email, password);
            }else{
                return user;            //if user is not created, return the user object which will be null
            }
        

        }catch(err){
            throw err;
        }

    }
    async login(email, password){
        try{
            const result = await this.account.createEmailPasswordSession({
            email: email,
            password: password
        });
        return result;
        }catch(err){
            throw err;
        }
        return null;
    }
    async logout(){
        try{
            await this.account.deleteSessions('current');
         }catch(err){
            throw err;  
        }
    }
    async getCurrentUser(){
        try{
            return await this.account.get();
        }catch(err){
           console.log('authService getCurrentUser error',err)
        }
        return null;        //if there is an error, return null work like if else
    }
}
const authService=new AuthService();


export default authService;