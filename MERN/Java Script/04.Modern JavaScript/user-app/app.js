import { appName } from "./user.js";
import {createUser} from "./user.js";
import {greetUser} from "./user.js";

const user=createUser("Swamy","developer");
console.log(appName);
console.log(user);
console.log(greetUser(user.name));