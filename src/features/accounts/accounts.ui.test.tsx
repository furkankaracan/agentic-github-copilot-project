import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderApp } from '@/test/render';

describe('Accounts', () => {
  it('filters the list by name or city', async () => {
    const user = userEvent.setup();
    renderApp({ route: '/accounts' });

    await user.type(screen.getByLabelText('Search accounts'), 'stuttgart');

    const rows = within(screen.getByRole('table')).getAllByRole('row');
    expect(rows).toHaveLength(2); // header + Fabrikam
    expect(screen.getByRole('link', { name: 'Fabrikam Industries' })).toBeInTheDocument();
  });

  it('creates an account and opens its detail page', async () => {
    const user = userEvent.setup();
    renderApp({ route: '/accounts/new' });

    await user.type(screen.getByLabelText('Name'), 'Proseware Inc.');
    await user.type(screen.getByLabelText('City'), 'Bursa');
    await user.type(screen.getByLabelText('Country'), 'Türkiye');
    await user.click(screen.getByRole('button', { name: 'Create account' }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Proseware Inc.' })).toBeInTheDocument();
  });

  it('shows when the selected account was created', () => {
    renderApp({ route: '/accounts/acc-001' });

    expect(screen.getByText('Created').nextElementSibling).toHaveTextContent('12 Jan 2026');
    expect(screen.queryByText('03 Feb 2026')).not.toBeInTheDocument();
  });

  it('counts only non-closed opportunities as open deals', () => {
    renderApp({ route: '/accounts' });

    const northwindCells = within(screen.getByRole('row', { name: /Northwind Traders/ })).getAllByRole('cell');
    const woodgroveCells = within(screen.getByRole('row', { name: /Woodgrove Bank/ })).getAllByRole('cell');

    expect(northwindCells[5]).toHaveTextContent(/^2$/);
    expect(woodgroveCells[5]).toHaveTextContent(/^0$/);
  });

  it('opens an opportunity from the account detail page', async () => {
    const user = userEvent.setup();
    renderApp({ route: '/accounts/acc-001' });

    await user.click(screen.getByRole('link', { name: 'Northwind POS Rollout' }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Northwind POS Rollout' })).toBeInTheDocument();
  });

  it('shows the domain error when the name is already taken', async () => {
    const user = userEvent.setup();
    renderApp({ route: '/accounts/new' });

    await user.type(screen.getByLabelText('Name'), 'northwind traders');
    await user.type(screen.getByLabelText('City'), 'Istanbul');
    await user.type(screen.getByLabelText('Country'), 'Türkiye');
    await user.click(screen.getByRole('button', { name: 'Create account' }));

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'New account' })).toBeInTheDocument();
  });
});
