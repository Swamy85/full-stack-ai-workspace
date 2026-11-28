export const appName="User Management";

export function createUser(name,role="user"){
    return {
        name,role
    }
}
export function greetUser(name){
    return `Welcome ${name}`;
}