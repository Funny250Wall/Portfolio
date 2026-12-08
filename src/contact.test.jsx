import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import Contact from './contact'

describe('Contact Component', () => {
    it('renders the contact page correctly', () => {
        render(
            <MemoryRouter>
                <Contact />
            </MemoryRouter>
        )

        expect(
            screen.getByRole('heading', { name: 'Contact Me' })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('heading', { name: 'Contact Information' })
        ).toBeInTheDocument()

        expect(
            screen.getByLabelText('First Name:')
        ).toBeInTheDocument()

        expect(
            screen.getByLabelText('Email:')
        ).toBeInTheDocument()

        expect(
            screen.getByLabelText('Message:')
        ).toBeInTheDocument()
    })
})