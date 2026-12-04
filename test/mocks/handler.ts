import {http , HttpResponse} from 'msw';
import {productsData} from './productsData';

export const handlers = [
    http.get('/category', ()=>{
        return HttpResponse.json([
            {id : 1 , name : 'Electronics'},
            {id : 2 , name : 'Clothing'},
            {id : 3 , name : 'Books'}
        ])
    }),

    http.get('/products', ()=>{
        return HttpResponse.json(productsData);
    }),

    http.get('/products/:id', ({params})=>{
        const id = parseInt(params.id as string);
        const product = productsData.find((p) => p.id === id);
        return HttpResponse.json(product);
    })
]

