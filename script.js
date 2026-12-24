console.log(document);

const post_button = document.getElementById('new_post')

const dialog = document.getElementById('post_box')

post_button.addEventListener('click', makeanewpost)

function makeanewpost(){
    dialog.showModal();
}

const exit_button = document.getElementById('cancel')

exit_button.addEventListener('click', closepost)

function closepost(){
    dialog.close();
}

const submit_button = document.getElementById('submit')

submit_button.addEventListener('click', createpost)

function createpost(){


    dialog.close();
}


const posts =[];
