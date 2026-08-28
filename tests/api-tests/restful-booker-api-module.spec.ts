import {expect, test} from "../../fixtures/hooks-fixture";
import apiPathData from "../../data/api-data/api-path-data.json";
import restfulApiData from "../../data/api-data/restful-booker-api-module-data.json";

// test("API Testing", async({ request }) => {
//   // API test cases would go here
//   const bookingIds = await request.get('booking');
//   console.log(await bookingIds.json());
// });

// test("API Test 2", async({ request }) => {
//   const bookingDetails = await request.get("booking/1");
//   console.log(await bookingDetails.json());
// });

test("id - 8 [Restful-Booker > Booking] Verify that the user is able to fetch all the booking IDs using GET API and receive valid response.", {
  tag:['@API', '@UAT'],
  annotation: {
    type: "Test Case Link",
    description: "https://www.rahulshettyacademy.com/AutomationPractice/edit/8"
  }
}, async({ request }) => {
    const bookingIdsResponse = await request.get(apiPathData.booking_path);
    const bookingIdsJsonResponse = await bookingIdsResponse.json();
    console.log(bookingIdsJsonResponse);
    expect(bookingIdsResponse.status()).toBe(200);
    expect(bookingIdsResponse.statusText()).toBe('OK');
    //expect(bookingIdsJsonResponse.ok()).toBeTruthy();
    expect(bookingIdsJsonResponse).not.toBeNull();
    expect(bookingIdsResponse.headers()['content-type']).toBe(restfulApiData.content_type);
});

test("id - 9 [Restful-Booker > Booking] Verify that the user is able to fetch booking details for a booking id using GET API and receive valid response.", {
  tag:['@API', '@UAT'],
  annotation: {
    type: "Test Case Link",
    description: "https://www.rahulshettyacademy.com/AutomationPractice/edit/9"
  }
}, async({ request }) => {
    const bookingResponse = await request.get(`${apiPathData.booking_path}/${restfulApiData.booking_id}`);
    const bookingJsonResponse = await bookingResponse.json();
    console.log(bookingJsonResponse);
    expect(bookingResponse.status()).toBe(200);
    expect(bookingResponse.statusText()).toBe('OK');
    expect(bookingResponse).not.toBeNull();
    expect(bookingJsonResponse.firstname).toEqual(restfulApiData.firstname);
});

test("id - 10 [Restful-Booker > Booking] Verify that the user is able to Create new booking using POST API and receive valid response.", {
  tag:['@API', '@UAT'],
  annotation: {
    type: "Test Case Link",
    description: "https://www.rahulshettyacademy.com/AutomationPractice/edit/10"
  }
}, async({ request }) => {
    const createBookingResponse = await request.post(apiPathData.booking_path, {
      data: restfulApiData.create_booking
    });
    const createBookingJsonResponse = await createBookingResponse.json();
    console.log(createBookingJsonResponse);
    expect(createBookingResponse.status()).toBe(200);
    expect(createBookingJsonResponse.booking).toMatchObject(restfulApiData.create_booking);
});

test("id - 11 [Restful-Booker > Booking] Verify that the user is able to Update an existing booking using PUT API and receive valid response.", {
  tag:['@API', '@UAT'],
  annotation: {
    type: "Test Case Link",
    description: "https://www.rahulshettyacademy.com/AutomationPractice/edit/11"
  }
}, async({ request, commonApiUtils }) => {
    const tokenValue = await commonApiUtils.createToken();
    const updateBookingResponse = await request.put(`${apiPathData.booking_path}/${restfulApiData.booking_id2}`, {
      headers: {
        // Basic Auth
        Cookie: `token=${tokenValue}`
      },
      data: restfulApiData.update_booking
    });
    const updatedBookingJsonResponse = await updateBookingResponse.json();
    console.log(updatedBookingJsonResponse);
    expect(updateBookingResponse.status()).toBe(200);
    expect(updateBookingResponse.statusText()).toBe('OK');
    expect(updateBookingResponse.ok()).toBeTruthy();
    expect(updatedBookingJsonResponse).toMatchObject(restfulApiData.update_booking);
    expect(updatedBookingJsonResponse.additionalneeds).toEqual(restfulApiData.update_booking.additionalneeds);
    
    //Get call to just check the update details are updated or not
    const respGet = await request.get(`${apiPathData.booking_path}/${restfulApiData.booking_id2}`);
    const bookingJsonResponseGet = await respGet.json();
    console.log(bookingJsonResponseGet);
    expect(bookingJsonResponseGet).toMatchObject(restfulApiData.update_booking);
  });

test("id - 12 [Restful-Booker > Booking] Verify that the user is able to partially update an existing booking using PATCH API and receive valid response.", {
  tag:['@API', '@UAT'],
  annotation: {
    type: "Test Case Link",
    description: "https://www.rahulshettyacademy.com/AutomationPractice/edit/12"
  }
}, async({ request, commonApiUtils }) => {
    const tokenValue = await commonApiUtils.createToken();
    const partialUpdateBookingResponse = await request.patch(`${apiPathData.booking_path}/${restfulApiData.booking_id2}`, {
      headers: {
        // Basic Auth
        Cookie: `token=${tokenValue}`
      },
      data: restfulApiData.update_partial_booking
    });
    const partialUpdatedBookingJsonResponse = await partialUpdateBookingResponse.json();
    console.log(partialUpdatedBookingJsonResponse);
    expect(partialUpdateBookingResponse.status()).toBe(200);
    expect(partialUpdateBookingResponse.statusText()).toBe('OK');
    expect(partialUpdatedBookingJsonResponse.firstname).toMatch(restfulApiData.update_partial_booking.firstname);
    expect(partialUpdatedBookingJsonResponse.lastname).toMatch(restfulApiData.update_partial_booking.lastname);
 
  });

test("id - 13 [Restful-Booker > Booking] Verify that the user is able to delete an existing booking using Delete API and receive valid response.", {
  tag:['@API', '@UAT'],
  annotation: {
    type: "Test Case Link",
    description: "https://www.rahulshettyacademy.com/AutomationPractice/edit/12"
  }
}, async({ request, commonApiUtils }) => {
    const tokenValue = await commonApiUtils.createToken();
    const deleteBookingResponse = await request.delete(`${apiPathData.booking_path}/${restfulApiData.booking_id3}`, {
      headers: {
        // Basic Auth
        Cookie: `token=${tokenValue}`
      }
    });
    expect(deleteBookingResponse.status()).toBe(201);
    expect(deleteBookingResponse.statusText()).toBe('Created');

    const getBookingResponse = await request.get(`${apiPathData.booking_path}/${restfulApiData.booking_id3}`);
    expect(getBookingResponse.status()).toBe(404);
    expect(getBookingResponse.statusText()).toBe('Not Found');
  });