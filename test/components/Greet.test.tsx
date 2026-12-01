import {it, expect, describe} from 'vitest';
import { render, screen } from '@testing-library/react';
import Greet from '../../src/components/Greet';
import '@testing-library/jest-dom';

describe('Greet component',()=>{
    it('should render the text Hello and the name', () => {
        render(<Greet name="John" />);
        const heading = screen.getByRole('heading');
        expect(heading).toBeInTheDocument();
        expect(heading).toHaveTextContent(/john/i);
    })

    it('should render button when name is not provided', () => {
        render(<Greet />);
        const button = screen.getByRole('button');
        expect(button).toBeInTheDocument();
        expect(button).toHaveTextContent(/login/i);
    })
})