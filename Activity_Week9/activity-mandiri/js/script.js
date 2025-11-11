function fn_ValForm() {
  var sMsg = "";
  var sName = document.getElementById("name").value;
  var sEmail = document.getElementById("email").value;
  var sMessage = document.getElementById("message").value;

  var emailRegex = /^[a-z0-9][a-z0-9_.-]*[a-z0-9]@[a-z0-9][a-z0-9_.-]*[a-z0-9]\.[a-z0-9]{2,4}$/;

  if (sName == "") {
    sMsg += "\n* Anda belum mengisikan nama";
  }

  if (sEmail == "") {
    sMsg += "\n* Anda belum mengisikan email";
  } else if (!emailRegex.test(sEmail)) {
    sMsg += "\n* Format email tidak valid (contoh: nama@email.com)";
  }

  if (sMessage == "") {
    sMsg += "\n* Anda belum mengisikan pesan";
  }

  if (sMsg != "") {
    alert("Peringatan:\n" + sMsg);
    return false;
  } else {
    alert("Form berhasil dikirim. Terima kasih!");
    return true;
  }
}
