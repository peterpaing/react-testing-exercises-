import {http , HttpResponse} from 'msw';

export const handlers = [
    http.get('/category', ()=>{
        return HttpResponse.json([
            {id : 1 , name : 'Electronics'},
            {id : 2 , name : 'Clothing'},
            {id : 3 , name : 'Books'}
        ])
    }),

    http.get('/products', ()=>{
        return HttpResponse.json([
            {id : 1 , name : 'Laptop' , categoryId : 1},
            {id : 2 , name : 'T-Shirt' , categoryId : 2},
            {id : 3 , name : 'Novel' , categoryId : 3}
        ])
    })
]

