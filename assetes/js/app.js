let cl = console.log;


let post = [
    {
        "userId": '1',
        "title" :'HTML',
        "content" : 'Hypertext Markup Language (HTML) '
    },

    {
        "userId": '2',
        "title" :'CSS',
        "content" : 'Cascading Style Sheets(CSS) '

    },

    {
        "userId":' 3',
        "title" :'JS',
        "content" : 'JavaScript. It is a lightweight, cross-platform, and interpreted scripting language. '
    },
    {
       "userId": '4',
        "title" :'Angular',
        "content" : 'Angular is a development platform, built on TypeScript. '
    },
    {
     
        "userId": '5',
        "title" :'SASS',
        "content" : ' Syntactically Awesome Style Sheets '
    }
]

const PostForm = document.getElementById('PostForm')
const titleControl = document.getElementById('title');
const contentControl  = document.getElementById('content');
const  AddPostBtn = document.getElementById('AddPostBtn');
const UpdatePostBtn = document.getElementById('UpdatePostBtn');


function snackerBar(msg, inconVlaue){
    Swal.fire({
        title : msg,
        timer : 3000,
        icon : inconVlaue
    })
}

function CreateCard (arr){
    result = ``;

    arr.forEach(ele =>{
        result += `
                <div id="${ele.userId}" class="section col-md-6 offset-md-3 ">
                  <div class="card mb-4 shadow">
                    <div class="card-header">
                        <h2>${ele.title}</h2>
                    </div>
                    <div class="card-body">
                        <p>${ele.content}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                    <button onclick="onEdit(this)" class="btn btn-sm btn-outline-primary">Edit</button>
                    <button onclick="onRemove(this)" class="btn btn-sm btn-outline-danger">Remove</button>
                </div>
                  </div>
            </div>
        `
    })
    const cardContainer = document.getElementById('cardContainer')
    cardContainer.innerHTML = result
}
CreateCard (post);

function onCardSubmit (eve){
    eve.preventDefault();

    let Post_OBJ ={
        title : titleControl.value,
        content: contentControl.value,
        userId : Date.now().toString()
    }
     post.unshift(Post_OBJ);

    CreateCard(post);   // 🔥 Re-render UI

    PostForm.reset();
     snackerBar(`The CardId ${Post_OBJ. userId} is Added successfully !!!`, `success`)
}


function onRemove(ele){
    let REMOVE_ID = ele.closest('.col-md-6').id;

    let getConfirm = confirm(`Are you sure you want to remove card with id ${REMOVE_ID}?`);

    if(getConfirm){
        // remove from array
        post = post.filter(obj => obj.userId != REMOVE_ID);

        // re-render UI
        CreateCard(post);

        snackerBar(`The card ${REMOVE_ID} is Remove  successfully !!!`, `success`)
    }
}

let EDIT_ID
function onEdit(ele){
    EDIT_ID = ele.closest('.col-md-6').id

    let EDIT_OBJ = post.find(i=> i.userId ===  EDIT_ID)

    titleControl.value = EDIT_OBJ.title;
    contentControl.value = EDIT_OBJ.content

    AddPostBtn.classList.add('d-none')
    UpdatePostBtn.classList.remove('d-none')

}


function onUpdatePost(){

    let UPDATE_OBJ ={
        title : titleControl.value,
        content : contentControl.value,
        userId : EDIT_ID
    }

    let getIndex = post.findIndex(i=> i.userId === EDIT_ID)
    post[getIndex] = UPDATE_OBJ

    CreateCard(post);   // 🔥 Re-render UI

    PostForm.reset();

    AddPostBtn.classList.remove('d-none')
    UpdatePostBtn.classList.add('d-none')

    snackerBar(`The cardId with ${UPDATE_OBJ.userId} UPdated Successfully !!`, `success`)
}



PostForm.addEventListener('submit', onCardSubmit)
UpdatePostBtn.addEventListener('click', onUpdatePost)

















