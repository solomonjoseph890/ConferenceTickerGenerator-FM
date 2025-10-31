const generateTicketBtn = document.querySelector(".generate-ticket");
const mainSection = document.querySelector("section");
const heroSection = document.querySelector(".hero-section");
const header = document.querySelector(".header");
const uploadDiv = document.querySelector(".upload-div");

const imgBtn = document.querySelector(".img-btn");
const documentText = document.querySelector(".document-text");
const documentInstruction = document.querySelector(".document-instructions");

const form = document.getElementById("document-form");
console.log(form);

const firstName = document.getElementById("fname");
const emailAddress = document.getElementById("email-address");
const githubUser = document.getElementById("github-user");

const uploadedDocumentFile = document.getElementById("upload-document-file");
const uploadLabel = document.querySelector(".upload-label");
const preview = document.getElementById("preview");
const uploadDocument = document.querySelector(".upload-document");

const firstErrorElement = document.getElementById("fname-error");
const emailErrorElement = document.getElementById("email-error");
const githubErrorElement = document.getElementById("github-error");

let fnameSuccess;
let emailSuccess;

uploadedDocumentFile.addEventListener("change", () => {
  const file = uploadedDocumentFile.files[0];

  if (file && file.size < 500 * 1024) {
    documentInstruction.style.color = "var(--Neutral-500)";
    documentInstruction.innerText =
      " upload your photo (JPG or PNG), max size: 500KB";

    if (file.type.startsWith("image/")) {
      preview.src = URL.createObjectURL(file);
      preview.style.display = "block";
      preview.classList.add("preview-style") + imgBtn.classList.add("hidden");
      documentText.classList.add("hidden");
      console.log(uploadDocument);
      uploadLabel.style.cursor = "defualt";

      const buttondiv = document.createElement("div");
      buttondiv.classList.add("button-div");
      uploadDocument.append(buttondiv);

      const removeImage = document.createElement("button");
      removeImage.classList.add("image-change");
      removeImage.innerText = "Remove Image";

      const changeImageLabel = document.createElement("label");
      changeImageLabel.htmlFor = "upload-document-file";

      const changeImageBtn = document.createElement("button");
      changeImageBtn.classList.add("image-change");
      changeImageBtn.innerText = "Change Image";

      changeImageLabel.append(changeImageBtn);
      buttondiv.append(changeImageLabel);
      buttondiv.append(removeImage);

      //disable file area clicking
      uploadedDocumentFile.disabled = true;

      removeImage.addEventListener("click", () => {
        uploadedDocumentFile.disabled = false;
        buttondiv.classList.add("hidden");
        imgBtn.classList.remove("hidden");
        documentText.classList.remove("hidden");
        preview.style.display = "none";
      });

      changeImageBtn.addEventListener("click", () => {
        console.log("hello01");
        console.log("hello02");
        changeImageFunction();
        console.log("hello03");
      });
    } else {
      alert("please upload an image file");
      preview.style.display = "none";
      imgBtn.classList.remove("hidden");
      documentText.classList.remove("hidden");
    }
  } else if (file && file.size > 500 * 1024) {
    documentInstruction.innerText =
      "❌ File too large. Please upload a photo under 500KB";
    documentInstruction.style.color = "red";
  }

  console.log(file.name);
  console.log(file.size);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formErrorChecks(event);
  // generateBtnClick()
});

function generateBtnClick() {
  // e.preventDefault();
  console.log("hello");
  // e.target.style.display = 'none';

  for (let index = 0; index < mainSection.childElementCount; index++) {
    const element = mainSection.children[index];
    element.style.display = "none";
  }
  heroSection.style.display = "none";
  // header.style.display = 'none';
  generateTicketBtn.style.display = "none";

  console.log(firstName);
  console.log(emailAddress);
  console.log(githubUser);

  createTicket();
}

function createTicket() {
  const mainSection = document.querySelector("section");

  console.log(firstName);

  firstName.classList.add("fname-value");
  // emailAddress.classList.add("email-value");

  const fnameValue = firstName.value;

  const emailValue = emailAddress.value;

  const githubValue = githubUser.value;

  console.log(fnameValue);
  console.log(emailValue);
  console.log(githubValue);
  console.log(mainSection);

  const responeText = document.createElement("h6");
  responeText.classList.add("respone-text");

  mainSection.append(responeText);

  // const fnamespan = document.createElement("span");
  // fnamespan.classList.add("fname-value");
  // responeText.append(fnamespan);
  // fnamespan.append(fnameValue);

  responeText.innerText =
    "Congrats, " + fnameValue + "!" + " Your ticket is ready.";

  const secondaryText = document.createElement("h3");
  secondaryText.classList.add("secondary-text");
  secondaryText.innerText =
    "We've emailed your ticket to " +
    emailValue +
    " and will send updates in the run up to the event.";
  mainSection.appendChild(secondaryText);

  const githubtext = document.createElement("h3");
  githubtext.classList.add("github-text");
  githubtext.innerText = "@" + githubValue;

  const imagediv = document.createElement("div");
  imagediv.classList.add("image-div");
  mainSection.append(imagediv);

  const ticketdivtop = document.createElement("div");
  ticketdivtop.classList.add("high-div");
  imagediv.append(ticketdivtop);

  const ticketImage = document.createElement("img");
  ticketImage.classList.add("ticket-image");
  ticketImage.setAttribute("src", "assets/images/pattern-ticket.svg");
  imagediv.append(ticketImage);

  const ticketLogo = document.createElement("img");
  ticketLogo.classList.add("ticket-logo");
  ticketLogo.setAttribute("src", "assets/images/logo-full.svg");
  ticketdivtop.append(ticketLogo);

  const ticketDescription = document.createElement("h3");
  ticketDescription.classList.add("ticket-desc");
  ticketDescription.innerText = "Jan 31, 2025 / Austin, TX";
  ticketdivtop.append(ticketDescription);

  const ticketdivlow = document.createElement("div");
  ticketdivlow.classList.add("lower-div");
  imagediv.append(ticketdivlow);

  const ticketProfilePic = document.createElement("img");
  ticketProfilePic.classList.add("ticket-pic");
  ticketProfilePic.src = preview.src;
  ticketProfilePic.style.display = "block";
  ticketdivlow.append(ticketProfilePic);

  const ticketname = document.createElement("h3");
  ticketname.classList.add("ticket-name");
  ticketname.innerText = fnameValue;
  ticketdivlow.append(ticketname);

  const ticketGithubUser = document.createElement("h4");
  ticketGithubUser.classList.add("ticket-user");
  ticketGithubUser.innerText = "@" + githubValue;
  ticketdivlow.append(ticketGithubUser);

  console.log(mainSection);
}

function formErrorChecks(event) {
  console.log(firstName, emailAddress);
  console.log("formErrorChecks" + event);
  fnameSuccess = false;
  emailSuccess = false;
  // correct spelling
  let messages = [];

  //firstname error

  if (firstName.value === "" || firstName.value == null) {
    messages.push("Name is required");
  }

  if (messages.length > 0) {
    console.log(firstErrorElement.innerText);
    firstErrorElement.innerText = "❌ " + messages.join(", ");
    // event.preventDefault();
  } else {
    fnameSuccess = true;
  }
  //email error

  const email = emailAddress.value.trim();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  console.log("reaching email error");

  if (!regex.test(email)) {
    emailErrorElement.textContent = "❌ Please enter a valid email";
    emailAddress.classList.add("invalid");
    // event.preventDefault();
  } else {
    emailErrorElement.textContent = "";
    emailAddress.classList.remove("invalid");
    console.log("Email OK:", email);
    emailSuccess = true;
  }

  console.log("end of function");
  console.log(fnameSuccess, emailSuccess);

  if (fnameSuccess && emailSuccess) {
    generateBtnClick();
  }
}

function changeImageFunction() {
  uploadedDocumentFile.disabled = false;
  console.log("hello1");
  const file = uploadedDocumentFile.files[0];
  console.log(file);

  if (file && file.size < 500 * 1024) {
    documentInstruction.style.color = "var(--Neutral-500)";
    documentInstruction.innerText =
      " upload your photo (JPG or PNG), max size: 500KB";
    console.log("hello3");

    if (file.type.startsWith("image/")) {
      preview.src = URL.createObjectURL(file);
      preview.style.display = "block";
      preview.classList.add("preview-style") + imgBtn.classList.add("hidden");
      documentText.classList.add("hidden");
      console.log(uploadDocument);
      uploadLabel.style.cursor = "defualt";
      console.log("hello4");
    } else {
      alert("please upload an image file");
      preview.style.display = "none";
      imgBtn.classList.remove("hidden");
      documentText.classList.remove("hidden");
    }
  } else if (file && file.size > 500 * 1024) {
    documentInstruction.innerText =
      "❌ File too large. Please upload a photo under 500KB";
    documentInstruction.style.color = "red";
  }
  console.log(file.name);
  console.log(file.size);
}
