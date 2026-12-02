import {render, screen} from '@testing-library/react';
import OrderStatusSelector from '../../src/components/OrderStatusSelector';
import {Theme} from '@radix-ui/themes';
import userEvent from '@testing-library/user-event';

describe('OrderStatusSelector', () => {
    it('should render new as default value', async () => {
        render(
            <>
            <Theme>
            <OrderStatusSelector onChange={vi.fn()} />
            </Theme>
            </>
        )

        const button = screen.getByRole('combobox');
        expect(button).toHaveTextContent(/new/i);
    });

    it('should render the correct status options', async () => {
        render(
            <>
            <Theme>
            <OrderStatusSelector onChange={vi.fn()} />
            </Theme>
            </>
        )

        const button = screen.getByRole('combobox');
        await userEvent.click(button);

        const options = screen.getAllByRole('option');
        const optionValues = options.map(option => option.textContent);
        expect(optionValues).toEqual(['New', 'Processed', 'Fulfilled']);
    })
})