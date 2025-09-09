let cl = console.log;

const blogForm = document.getElementById('blogForm')
const titleControler = document.getElementById('title')
const contentControler = document.getElementById('content')
const blogContainer = document.getElementById('blogContainer')
const spinner = document.getElementById('spinner')

const snackBar = (msg, icon) =>{
    Swal.fire({
        title:msg,
        icon:icon,
        timer:1500
    })
}

let blogArr = []

const onSubmitBlog = (eve)=>{
    eve.preventDefault()
   let blogObj = {
    title:titleControler.value,
    content:contentControler.value
   }
   cl(blogObj)
   blogForm.reset()
   spinner.classList.remove('d-none')
   postBlog(blogObj)
                    .then(res=>{
                        return fetchBlog()
                    })
                    .then(Data=>{
                        blogTemplating(Data)
                        spinner.classList.add('d-none')
                    })
                    .catch(err=>{
                        cl(err)
                        snackBar(err, 'error')
                        spinner.classList.add('d-none')
                    })
}

blogForm.addEventListener('submit', onSubmitBlog)

const postBlog = (obj)=>{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            let err = Math.random()>=0.5 ? false : true
            if(!err){
                blogArr.unshift(obj)
                let res = 'blog created successfully!!!'
                resolve(res)
            }else{
                err = 'Somthing went wrong while creating blog!!!'
                reject(err)
            }
        }, 1800)
    })
}

const fetchBlog = () =>{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            let err = Math.random() >= 0.5 ? false : true;
            if(!err){
                let data = blogArr
                resolve(data)
                snackBar(`Blog is created successfully!!!`, 'success')
            }else{
                err = 'somthing went wrong while fetching data!!!'
                reject(err)
            }
        })
    })
}

const blogTemplating = (arr)=>{
    let result = ``
    arr.forEach(f=>{
        result += `<div class="col-md-4">
                <div class="card">
                    <div class="card-header">
                        <h4>${f.title}</h4>
                    </div>
                    <div class="card-body">
                        <p>${f.content}</p>
                    </div>
                    <div class="card-footer">
                        <button class="btn btn-primary">Edit</button>
                        <button class="btn btn-danger">Remove</button>
                    </div>
                </div>
            </div>`
    })
    blogContainer.innerHTML = result;
}