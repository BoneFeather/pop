console.log(document);

const post_button = document.getElementById('new_post')

const dialog = document.getElementById('post_box')

post_button.addEventListener('click', makeanewpost)

function makeanewpost(){
    dialog.showmodal();
}





const posts =[];
