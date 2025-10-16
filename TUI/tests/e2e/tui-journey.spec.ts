import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/HomePage.js';
import { SearchResultsPage } from '../../src/pages/SearchResultsPage.js';
import { HotelPage } from '../../src/pages/HotelPage.js';
import { FlightsPage } from '../../src/pages/FlightsPage.js';
import { PassengerPage } from '../../src/pages/PassengerPage.js';
import { randomIndex, randomChildAge } from '../../src/utils/helpers.js';

test('TUI full journey - POM', async ({ page }) => {
  const home = new HomePage(page);
  const results = new SearchResultsPage(page);
  const hotel = new HotelPage(page);
  const flights = new FlightsPage(page);
  const passenger = new PassengerPage(page);

  // 1. Open the homepage
  const url = 'https://www.tui.be/nl';
  await home.goto(url);

  // 2. Accept cookies
  const cookiesAccepted = await home.acceptCookies();
  console.log('Cookies accepted:', cookiesAccepted);

  // 3/4. Select random departure and destination (heuristic selectors)
  // 3/4. Prefer selecting airports by IATA code: LHR -> HYD
  try {
    const depSelected = await home.selectDepartureByCode('LHR');
    console.log('Selected departure by code LHR:', depSelected);
    const destSelected = await home.selectDestinationByCode('HYD');
    console.log('Selected destination by code HYD:', destSelected);
  } catch (err) {
    console.warn('Could not select departure/destination by code, falling back to random:', err);
    try {
      await home.openDepartureDropdown();
      const depOptions = await home.getDepartureOptions();
      const depCount = await depOptions.count();
      const depIndex = randomIndex(depCount || 1);
      await home.selectDepartureByIndex(depIndex);
      console.log('Selected departure index', depIndex);

      await home.openDestinationDropdown();
      const destOptions = await home.getDestinationOptions();
      const destCount = await destOptions.count();
      const destIndex = randomIndex(destCount || 1);
      await home.selectDestinationByIndex(destIndex);
      console.log('Selected destination index', destIndex);
  } catch (error_) { console.warn('Could not select departure/destination using placeholders:', error_); }
  }

  // 5. Select date
  try { await home.openDatepicker(); await home.selectFirstAvailableDate(); console.log('Selected a departure date'); } catch (e) { console.warn('Date selection not available'); }

  // 6. Rooms & Guests
  try {
    await home.openRoomsGuests();
    await home.setAdults(2);
    await home.setChildren(1);
    const childAge = randomChildAge();
    if (typeof childAge === 'number') {
      await home.setChildAge(0, childAge);
    }
    console.log('Set guests: 2 adults, 1 child age', childAge);
  } catch (e) { console.warn('Rooms & guests section not manipulated', e); }

  // 7. Search
  await home.clickSearch();

  // 8. Pick first hotel
  await results.waitForResults();
  await results.selectFirstHotel();

  // 9. Continue on hotel page
  await hotel.continueToFlights();

  // 10. Select flights
  await flights.selectFirstAvailableFlight();
  await flights.continueToPassenger();

  // 11. Passenger page checks
  // Try to continue with missing details to provoke validation
  await passenger.continue();
  // 12. Validate error messages
  const firstNameError = await passenger.getFieldError('span[data-testid="error-firstname"]');
  const lastNameError = await passenger.getFieldError('span[data-testid="error-lastname"]');
  console.log('Passenger validation errors:', { firstNameError, lastNameError });

  // Finally, assert that at least one validation message is present (simulating negative test)
  expect(firstNameError || lastNameError).toBeTruthy();
});
