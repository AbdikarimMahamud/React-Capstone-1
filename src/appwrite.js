import { Client } from "appwrite"
const database_id=import.meta.env.VITE_APPWRITE_DATABASE_ID
const project_id=import.meta.env.VITE_APPWRITE_PROJECT_ID
const table_id=import.meta.env.VITE_APPWRITE_TABLE_ID
const endPoint_id=import.meta.env.VITE_APPWRITE_ENDPOINT


const client=new Client()
.setEndpoint(endPoint_id)
.setProject(project_id)

const database=new Database(client)

export default async function updateSearch(searchTerm,count){

    try{

    }

    catch{
        
    }
}