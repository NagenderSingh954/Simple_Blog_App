import { Client, Account, ID, TablesDB, Databases,Storage, Query} from "appwrite";
import conf from "../config/config.js";
import { data } from "react-router";

export class Service{
    client = new Client()
    tablesDB;
    bucket;
    constructor(){
        this.client.setEndpoint(conf.appwriteUrl) 
        .setProject(conf.projectId);
        // this.tablesDB = new TablesDB(this.client);
        this.tablesDB = new TablesDB(this.client);
        this.bucket = new Storage(this.client);
    }
   async createPost({ slug, title, content, featuredImage, status, userId,userName }){
    
        try{
            return await this.tablesDB.createRow({
                databaseId: conf.databaseId,
                tableId: conf.collectionTableId,
                rowId:slug,
                data: {
                        "title":title,
                        "content":content,
                        "featuredImage":featuredImage,
                        "status":status,
                        "userid":userId,
                        "username":userName  
                    }
                    // data:{                  //this was the same as the below but now sql is being used so we have to pass the   
                    //                                   data in the form of key value pair
                    //     title,
                    //     content,
                    //     featuredImage,
                    //     status,
                    //     userId
                    // }
            }
            );

        }catch(err){
            console.log("Appwrite error :: createPost :: error", err);
        }
   }
   async updatePost(slug,{title,content,featuredImage,status}){
    try{
        return await this.tablesDB.updateRow({
            databaseId: conf.databaseId,
            tableId: conf.collectionTableId,
            rowId:slug,
            data: {
                    "title":title,
                    "content":content,
                    "featuredImage":featuredImage,
                    "status":status
                }
        })
    }catch(err){
        console.log("Appwrite error :: updatePost :: error", err);
    }
   }

   async deletePost(slug){
    try{
         await this.tablesDB.deleteRow({            //we can return the await also but for the frontend we return true or false 
         //                                             based on the success or failure of the operation
            databaseId: conf.databaseId,
            tableId: conf.collectionTableId,
            rowId:slug
        })
        return true;
    }catch(err){
        console.log("Appwrite error :: deletePost :: error", err);
        return false;
    }
   }

   async getPost(slug){
    try{
        return await this.tablesDB.getRow({
            databaseId: conf.databaseId,
            tableId: conf.collectionTableId,
            rowId:slug
        })
    }catch(err){
        console.log("Appwrite error :: getPost :: error", err);
    }
    }

    async getPosts(query=[Query.equal("status","active")]){
        try{
            return await this.tablesDB.listRows({
                databaseId: conf.databaseId,
                tableId: conf.collectionTableId,
                queries: query                      //here we can give directy query to this but for readable code we are passing 
                //                                    the query as a parameter from the frontend and then using it here
            })
            
        }catch(err){
        console.log("Appwrite error :: getPosts :: error", err);
    }
   }

   //file upload and delete functions
    async uploadFile(file){
        try{
           return await this.bucket.createFile({
                bucketId: conf.bucketId,
                fileId: ID.unique(),
                file: file
            });
           
        }catch(err){
            console.log("Appwrite error :: uploadFile :: error", err);
            return false;
        }
    }
    async deleteFile(fileId){
        try{
            await this.bucket.deleteFile({
                bucketId: conf.bucketId,
                fileId: fileId
            });
            return true;
        }catch(err){
            console.log("Appwrite error :: deleteFile :: error", err);
            return false;
        }
    }
        getFilePreview(fileId){
            try{
                return this.bucket.getFilePreview({
                    bucketId: conf.bucketId,
                    fileId: fileId
                })
            }catch(err){
                console.log("Appwrite error :: getFilePreview ::error", err);
            }
        }
        gettingFileView(fileId){
            try{
                return this.bucket.getFileView({
                    bucketId: conf.bucketId,
                    fileId: fileId
                })
            }catch(err){
                console.log("Appwrite error :: gettingFileView ::error", err);
            }
        }

}
const appwriteService = new Service();
export default appwriteService