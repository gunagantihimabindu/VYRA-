

let profileName=document.querySelector("#profileName");
let profileEmail=document.querySelector("#profileEmail");
let profilePhone=document.querySelector("#profilePhone");
let editButton=document.querySelector("#editProfile");

function loadProfile(){
profileName.value=localStorage.getItem("profileName") || "";
profileEmail.value=localStorage.getItem("profileEmail") || "";
profilePhone.value=localStorage.getItem("profilePhone") || "";
}

editButton.addEventListener("click",function(){
    if(profileName.readOnly){
        profileName.readOnly=false;
        profileEmail.readOnly=false;
        profilePhone.readOnly=false;
        editButton.innerHTML="Save Profile";
    }
    else{
        if(profileName.value.trim() === "" || profileEmail.value.trim() === "" || profilePhone.value.trim() === "" ){
            alert("Please fill all profile details");
            return;
        }
        localStorage.setItem("profileName",profileName.value.trim());
        localStorage.setItem("profileEmail",profileEmail.value.trim());
        localStorage.setItem("profilePhone",profilePhone.value.trim());
            profileName.readOnly=true;
            profileEmail.readOnly=true;
            profilePhone.readOnly=true;
        editButton.innerHTML='<i class="bi bi-pencil-square"></i> Edit Profile';
        alert("Profile updated Successfully!")

    }
});
loadProfile();
// profile photo
let profileImage = document.querySelector("#profileImage");
let uploadPhoto = document.querySelector("#uploadPhoto");

// Load saved profile photo
let savedPhoto = localStorage.getItem("profilePhoto");

if (savedPhoto) {
    profileImage.src = savedPhoto;
}

// Upload and preview photo
uploadPhoto.addEventListener("change", function () {

    let file = uploadPhoto.files[0];

    if (file) {

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image!");
            return;
        }

        let reader = new FileReader();

        reader.onload = function (event) {

            profileImage.src = event.target.result;

            localStorage.setItem(
                "profilePhoto",
                event.target.result
            );

            alert("Profile photo updated successfully!");
        };

        reader.readAsDataURL(file);
    }
});
// remove profile
let removePhoto = document.querySelector("#removePhoto");

removePhoto.addEventListener("click", function () {

    let confirmRemove = confirm("Are you sure you want to remove your profile photo?");

    if (confirmRemove) {
        localStorage.removeItem("profilePhoto");

        profileImage.src = "https://via.placeholder.com/120";

        uploadPhoto.value = "";

        alert("Profile photo removed successfully!");
    }
});
// 
let accountCreated=localStorage.getItem("accountCreated");
if(!accountCreated){
    accountCreated=new Date().toLocaleDateString("en-IN");
    localStorage.setItem("accountCreated",accountCreated);
}
document.querySelector("#accountCreated").value=accountCreated;