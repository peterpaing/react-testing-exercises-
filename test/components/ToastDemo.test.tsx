import {render, screen} from '@testing-library/react';
import ToastDemo from '../../src/components/ToastDemo';
import {Toaster} from 'react-hot-toast';
import userEvent from '@testing-library/user-event';

describe('ToastDemo component', () => {
    it('should render the button and display toast on click', async () => {
        render(<>
            <ToastDemo />
            <Toaster/>
            </>)

        const button = screen.getByRole('button');
        userEvent.click(button);
        const toastMessage = await screen.findByText(/success/i);
        expect(toastMessage).toBeInTheDocument();

    })
})