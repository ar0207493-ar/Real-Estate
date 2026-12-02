import fs from 'node:fs/promises';
import path from 'node:path';

export async function resetProjectDirectory(relative){
 const workspace=await fs.realpath(process.cwd()),target=path.resolve(workspace,relative);
 if(target===workspace||!target.startsWith(workspace+path.sep))throw Error('Refusing to clear outside project: '+target);
 try{const actual=await fs.realpath(target);if(actual!==target)throw Error('Refusing to clear a linked directory: '+target)}catch(error){if(error.code!=='ENOENT')throw error}
 await fs.rm(target,{recursive:true,force:true});
 await fs.mkdir(target,{recursive:true});
 return target;
}
