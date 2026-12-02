import { render, screen } from '@testing-library/react';
import OrderStatusSelector from '../../src/components/OrderStatusSelector';
import { Theme } from '@radix-ui/themes';
import userEvent from '@testing-library/user-event';

describe('OrderStatusSelector', () => {
  const renderComponent = () => {
  const onChange = vi.fn();

  render(
    <Theme>
      <OrderStatusSelector onChange={onChange} />
    </Theme>
  );

  return {
    user: userEvent.setup(),
    button: screen.getByRole('combobox'),
    getOptions: () => screen.findAllByRole('option'),
    onChange,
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

it.each([
  { label: 'Processed', value: 'processed' },
  { label: 'Fulfilled', value: 'fulfilled' },
])('should call onChange when $label is selected', async ({ label, value }) => {
  const { user, button, onChange } = renderComponent();

  await user.click(button);

  const option = await screen.findByRole('option', {
    name: label,
  });

  await user.click(option);

  expect(onChange).toHaveBeenCalledTimes(1);
  expect(onChange).toHaveBeenCalledWith(value);
});
});
