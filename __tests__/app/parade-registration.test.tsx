import React from 'react'
import { render, screen } from '@testing-library/react'
import ParadeRegistration, { metadata } from '../../src/app/parade-registration/page'
import { paradeRegistration } from '../../src/data/parade-registration'

describe('Parade registration page', () => {
  it('names the current parade year in the heading and the search description', () => {
    render(<ParadeRegistration />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      `${paradeRegistration.year} Central Pennsylvania Independence Day Parade Registration`
    )
    expect(metadata.description).toContain(String(paradeRegistration.year))
  })

  it('mentions no other year', () => {
    const { container } = render(<ParadeRegistration />)
    const years = container.textContent?.match(/\b20\d\d\b/g) ?? []
    expect(new Set(years)).toEqual(new Set([String(paradeRegistration.year)]))
  })

  it('has a date label with the right weekday', () => {
    const july4 = new Date(Date.UTC(paradeRegistration.year, 6, 4))
    const label = july4.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    })
    expect(paradeRegistration.dateLabel).toBe(label)
  })

  it('sends both register buttons to the registration form', () => {
    render(<ParadeRegistration />)
    const links = screen.getAllByRole('link', { name: 'Register Your Group Now' })
    expect(links).toHaveLength(2)
    links.forEach((link) => expect(link).toHaveAttribute('href', paradeRegistration.formUrl))
  })
})
