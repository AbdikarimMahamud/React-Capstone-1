const database_id=import.meta.env.VITE_APPWRITE_DATABASE_ID
const project_id=import.meta.env.VITE_APPWRITE_PROJECT_ID
const table_id=import.meta.env.VITE_APPWRITE_TABLE_ID

export default function logIds(){
    console.log(database_id,project_id,table_id)
}