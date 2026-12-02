import {render, screen} from '@testing-library/react';
import SearchBox from '../../src/components/SearchBox';
import userEvent from '@testing-library/user-event';


describe('SearchBox component' , ()=>{


    const user = userEvent.setup();

    const renderComponent = ()=>{
        const onChange = vi.fn()
        render(<SearchBox onChange={onChange}/>)

        return {
            input : screen.getByPlaceholderText(/search/i),
            onChange
        }
    }

    it('should render the input for search', ()=>{

        const {input} = renderComponent();
        expect(input).toBeInTheDocument();
    })

    it('should call Onchange when user press the enter' , async()=>{

        const {input , onChange} = renderComponent();
        const searchTerms = 'searchTerms'

        await user.type(input, searchTerms +'{enter}')

        expect(onChange).toHaveBeenCalledWith(searchTerms)

    })

    it('should  not call Onchange when user press the enter without any search' , async()=>{

        const {input , onChange} = renderComponent();
        const searchTerms = ''

        await user.type(input, searchTerms +'{enter}')

        expect(onChange).not.toHaveBeenCalled();

    })
})