/*
import {test1,browserName,Product} from "./ModuleExportData.js"


test1();
console.log(browserName);

//object
let p1=new Product(111,'iphone');
p1.disply();
*/

import * as data from "./ModuleExportData.js"


data.test1();

console.log(data.browserName);

let p1=new data.Product(222,'laptop');
p1.disply();

