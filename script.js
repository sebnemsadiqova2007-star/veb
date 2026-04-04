/*
function yoxla() {
    let email = document.getElementById("email").value.trim();
    let sifre = document.getElementById("password").value.trim();

    if (email === "" || sifre === "") {
        alert("Zəhmət olmasa bütün xanaları doldurun!");
        return;
    }
    //emailin formatını yoxlayırıq və içərisində . və @ olduğundan əmin oluruq
    if (email.includes("@") && email.includes(".")) {
        // sifrəmizin uzunluğunun 8 simvolsan çox olmasını tələb edirik
        if (sifre.length >= 8) {
            // Əgər hər şey düzdürsə, formu serverə itələyirik
            document.getElementById("form").submit();
        } else {
            alert("Şifrə ən az 8 simvol olmalıdır!");
        }
    }
    //geridə qalan digər ola biləcək ehtimallar üçün else veririk
     else {
        alert("Email formatı düzgün deyil!");
    }
}
    */

function yoxla() {
    // Heç bir filtr qoymuruq ki, yazdığımız SQL kodları backend-ə çatsın
    document.getElementById("form").submit();
}