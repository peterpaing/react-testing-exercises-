import {render, screen} from '@testing-library/react';
import TagList from '../../src/components/TagList';

describe('TagList component', () => {
    it('render tags correctly', async () => {
        render(<TagList />);

        const itemsTag = await screen.findAllByRole('listitem');
        expect(itemsTag.length).toBeGreaterThan(0);
    })
})