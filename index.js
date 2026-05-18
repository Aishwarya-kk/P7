const mongoose=require("mongoose");

main().then(()=>{
    console.log("connetion is sucessfull");
})
.catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect("mongodb://127.0.0.1/my_database");
}

