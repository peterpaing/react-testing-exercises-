import {render, screen} from '@testing-library/react';
import ExpandableText from '../../src/components/ExpandableText';
import userEvent from "@testing-library/user-event"

describe('ExpandableText', () => {

    const longText = "a".repeat(256);
    const substring = longText.substring(0, 255) + "...";

    it('should render the short text wihhout "Show More" button', () => {  
        render(<ExpandableText text="This is a short text." />);
        expect(screen.getByText("This is a short text.")).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: /Show More/i })).not.toBeInTheDocument();
    })

    it('should render the long text with "Show More" button', () => {
        render(<ExpandableText text={longText} />);
        expect(screen.getByText(substring)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Show More/i })).toBeInTheDocument();
    })

    it('should expand the text when "Show More" button is clicked', async () => {
        render(<ExpandableText text={longText} />);
        const showMoreButton = screen.getByRole('button', { name: /Show More/i });
        await userEvent.click(showMoreButton);
        const showLessButton = screen.getByRole('button', { name: /Show Less/i });
        await userEvent.click(showLessButton);
        expect(screen.getByText(substring)).toBeInTheDocument();
        
        
    })
})