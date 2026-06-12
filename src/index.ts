import fs from "fs-extra";
import protobuf from "protobufjs";


protobuf.load('a.proto').then(root => {
    const Person = root.lookupType("Person");

    const person =  {name : "alice" , age : 200};

    const buffer = Person.encode(person).finish();

    fs.writeFileSync('binary.bin' , buffer);

    console.log("person serialized and saved in file",buffer);

    const data = fs.readFileSync('binary.bin' );

    console.log("decoding file ");

    const result = Person.decode(data);

    console.log("desiarlized_data",result);


})