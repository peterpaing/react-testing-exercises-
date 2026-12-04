import {http , HttpResponse} from 'msw';

export const handlers = [
    http.get('category', ()=>{
        return HttpResponse.json([
            {id : 1 , name : 'Electronics'},
            {id : 2 , name : 'Clothing'},
            {id : 3 , name : 'Books'}
        ])
    })
]

