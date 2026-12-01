import { render, screen } from '@testing-library/react';
import UserAccount from '../../src/components/UserAccount'
import { User } from '../../src/entities';

describe('UserAccount', () => {
    
    it('should render user\'s name ' , ()=>{
        const user: User = {id: 1, name: 'John Doe'};
        render(<UserAccount user={user} />);
        expect(screen.getByText(user.name)).toBeInTheDocument();
    })

    it('should render edit button for admin user' , ()=>{
        const user = {id: 1, name: 'John Doe', isAdmin: true};
        render(<UserAccount user={user} />);
        const button =screen.getByRole('button');
        expect(button).toBeInTheDocument();
        expect(button).toHaveTextContent(/edit/i);
    })

    it('should not render edit button for regular user' , ()=>{
        const user = {id: 1, name: 'John Doe'};
        render(<UserAccount user={user} />);
        const button = screen.queryByRole('button');
        expect(button).not.toBeInTheDocument();
    })
})