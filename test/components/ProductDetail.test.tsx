import {render, screen} from '@testing-library/react';
import ProductDetail from '../../src/components/ProductDetail';
import {server} from '../mocks/server';
import {http, HttpResponse} from 'msw';
import {productsData} from '../mocks/productsData';

describe('ProductDetail', ()=>{
    it('should render the product detail', async () => {
    const product = productsData[0];
    render(<ProductDetail productId={product.id} />);

    expect(await screen.findByText(`Name: ${product.name}`)).toBeInTheDocument();
    expect(screen.getByText(`Price: $${product.price}`)).toBeInTheDocument();
    });

    it('should render product not found when productId is invalid', async ()=>{
        server.use(http.get('/products/:id', ()=>{ return HttpResponse.json(null); }));
        render(<ProductDetail productId={999}/>);
        expect(await screen.findByText(/not found/i)).toBeInTheDocument();
    });

    it('should render error when productId is not provided', async ()=>{
        render(<ProductDetail productId={0}/>);
        expect(await screen.findByText(/invalid productid/i)).toBeInTheDocument();
    });
});