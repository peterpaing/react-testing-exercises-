import {render ,screen} from '@testing-library/react';
import ProductList from '../../src/components/ProductList';
import {server} from '../mocks/server';
import {http , HttpResponse} from 'msw';

describe('ProductList', ()=>{
    it('should render the product list', async ()=>{
        render(<ProductList/>);
        const productItems = await screen.findAllByRole('listitem');
        expect(productItems).toHaveLength(3);
    })

    it('should show no products available message when the product list is empty', async ()=>{
        
        server.use(
            http.get('/products', ()=>{
                return HttpResponse.json([]);
            })
        )

        render(<ProductList/>);
        const noProductsMessage = await screen.findByText(/no products/i); 
        expect(noProductsMessage).toBeInTheDocument(); 
    })
})