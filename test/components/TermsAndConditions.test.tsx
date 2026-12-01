import { render ,screen } from '@testing-library/react';
import TermsAndConditions from '../../src/components/TermsAndConditions';
import userEvent from "@testing-library/user-event"

describe('TermsAndConditions', () => {

    it('should render the component correctly', () => {
        render(<TermsAndConditions />);
        expect(screen.getByRole('heading', { name: /Terms & Conditions/i })).toBeInTheDocument();
        const checkBox = screen.getByRole('checkbox')
        expect(checkBox).toBeInTheDocument()
        expect(checkBox).not.toBeChecked()

        const button = screen.getByRole('button')
        expect(button).toBeDisabled()
    })

    it('should button active when user click the checkbox', async()=>{
        render(<TermsAndConditions/>)

        const checkBox = screen.getByRole('checkbox')
        const user = userEvent.setup()
        await user.click(checkBox)
        expect(screen.getByRole('button')).toBeEnabled()
    })
})