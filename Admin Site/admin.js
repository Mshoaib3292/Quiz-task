

// async function createAdminFirst(){
// //    var adminKey = await firebase.database().ref("admin").
//      await firebase.auth().createUserWithEmailAndPassword("admin@admin.com","admin1234")
//      .then(async(snap)=>{
//         await firebase.database().ref("admin").child(snap.user.uid).set({
//             name : "Admin",
//             email : "admin@admin.com",
//             role:"admin",
//             password:"admin1234" ,
//             adminKey : snap.user.uid
//         })
//         alert("admin create")

//      })

// }

// createAdminFirst()



async function login(){
    var email = document.getElementById("email").value
    var password = document.getElementById("password").value

    await firebase.auth().signInWithEmailAndPassword(email,password)
    .then((snap)=>{
        console.log(snap.user.uid)
        localStorage.setItem("admin",true)
        localStorage.setItem("userid",snap.user.uid)

        window.location.href = "dashboard.html"
    })
    .catch((e)=>{
        console.log(e)
    })
}
 