import {render, screen} from '@testing-library/react';
import ProductImageGallery from '../../src/components/ProductImageGallery';


describe('ProductImageGallery component', () => {

    it('should render no images when the imageUrls array is empty', () => {
       const {container} = render(<ProductImageGallery imageUrls={[]} />);
        expect(container).toBeEmptyDOMElement();
    });

    it('should render a list of images when imageUrls array is provided', () => {
    const imageUrls = ['image1.jpg', 'image2.jpg', 'image3.jpg'];
    render(<ProductImageGallery imageUrls={imageUrls} />);

    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(imageUrls.length);

    imageUrls.forEach((url, index) => {
        expect(images[index]).toHaveAttribute('src', url);
    });
    });
})