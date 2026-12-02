import { render, screen } from '@testing-library/react';
import OrderStatusSelector from '../../src/components/OrderStatusSelector';
import { Theme } from '@radix-ui/themes';
import userEvent from '@testing-library/user-event';

describe('OrderStatusSelector', () => {
  const renderComponent = () => {
    render(
      <Theme>
        <OrderStatusSelector onChange={vi.fn()} />
      </Theme>
    );

    return {
      user: userEvent.setup(),
      button: screen.getByRole('combobox'),
      getOptions: () => screen.findAllByRole('option'),
    };
  };

  it('should render New as the default value', () => {
    const { button } = renderComponent();

    expect(button).toHaveTextContent(/new/i);
  });

  it('should render the correct status options', async () => {
    const { user, button, getOptions } = renderComponent();

    await user.click(button);

    const options = await getOptions();
    const optionValues = options.map(option => option.textContent);

    expect(optionValues).toEqual(['New', 'Processed', 'Fulfilled']);
  });
});