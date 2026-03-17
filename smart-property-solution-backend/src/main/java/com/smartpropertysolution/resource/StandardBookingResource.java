package com.smartpropertysolution.resource;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.util.CollectionUtils;

import com.smartpropertysolution.dao.StandardRentBookingDao;
import com.smartpropertysolution.dao.StandardRentPaymentDao;
import com.smartpropertysolution.dto.BookStandardRoomRequest;
import com.smartpropertysolution.dto.CommonApiResponse;
import com.smartpropertysolution.dto.StandardRentBookingResponse;
import com.smartpropertysolution.entity.Property;
import com.smartpropertysolution.entity.StandardRentBooking;
import com.smartpropertysolution.entity.StandardRentPayment;
import com.smartpropertysolution.entity.User;
import com.smartpropertysolution.service.PropertyService;
import com.smartpropertysolution.service.UserService;
import com.smartpropertysolution.utility.Constants.BookingPaymentStatus;
import com.smartpropertysolution.utility.Constants.BookingPaymentType;
import com.smartpropertysolution.utility.Constants.BookingStatus;
import com.smartpropertysolution.utility.Constants.UserRole;
import com.smartpropertysolution.utility.Helper;

@Component
public class StandardBookingResource {

	private final Logger LOG = LoggerFactory.getLogger(StandardBookingResource.class);

	@Autowired
	private PropertyService propertyService;

	@Autowired
	private UserService userService;

	@Autowired
	private StandardRentBookingDao standardRentBookingDao;

	@Autowired
	private StandardRentPaymentDao standardRentPaymentDao;

	public ResponseEntity<CommonApiResponse> bookStandardRoom(BookStandardRoomRequest request) {

		LOG.info("Request received for booking the property standard rent");

		CommonApiResponse response = new CommonApiResponse();

		String currentTime = String
				.valueOf(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant().toEpochMilli());

		if (request == null) {
			response.setResponseMessage("request is null");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		if (request.getGuestId() == 0) {
			response.setResponseMessage("missing guest id");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		if (request.getPropertyId() == 0) {
			response.setResponseMessage("missing property id");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		Property property = this.propertyService.getById(request.getPropertyId());

		if (property == null) {
			response.setResponseMessage("property not found!!!");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		User guest = this.userService.getUserById(request.getGuestId());

		if (guest == null || !guest.getRole().equals(UserRole.ROLE_GUEST.value())) {
			response.setResponseMessage("Guest Not Found");
			response.setSuccess(false);
			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		String startMonth = request.getStartDate().split(" ")[0];
		Integer startYear = Integer.parseInt(request.getStartDate().split(" ")[1]);

		String endMonth = request.getEndDate().split(" ")[0];
		Integer endYear = Integer.parseInt(request.getEndDate().split(" ")[1]);

		LocalDateTime startDateTime = Helper.convertToDate(startMonth, startYear, true);
		LocalDateTime endDateTime = Helper.convertToDate(endMonth, endYear, false);

		String startDateTimeInMillis = Helper.convertToMillisString(startDateTime);
		String endDateTimeInMillis = Helper.convertToMillisString(endDateTime);

		List<StandardRentBooking> existingBookings = this.standardRentBookingDao
				.findByPropertyAndStatusAndStartDateLessThanEqualAndEndDateGreaterThanEqual(property,
						BookingStatus.APPROVED.value(), startDateTimeInMillis, endDateTimeInMillis);

		if (!CollectionUtils.isEmpty(existingBookings)) {
			response.setResponseMessage("Property Already Booked in selected Range, you can check for other months!!!");
			response.setSuccess(false);
			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		StandardRentBooking booking = new StandardRentBooking();
		booking.setMonthlyRent(new BigDecimal(property.getPrice()));
		booking.setBookingId(Helper.generateBookingId());
		booking.setBookingTime(currentTime);
		booking.setGuest(guest);
		booking.setProperty(property);
		booking.setStartDate(startDateTimeInMillis);
		booking.setEndDate(endDateTimeInMillis);
		booking.setTotalStayMonth(Helper.getMonthsBetween(startDateTimeInMillis, endDateTimeInMillis).size());
		booking.setStatus(BookingStatus.PENDING.value());

		StandardRentBooking updatedBooking = this.standardRentBookingDao.save(booking);

		if (updatedBooking == null) {
			response.setResponseMessage("Failed to book for property rent!!!");
			response.setSuccess(false);
			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		List<String> bookedMonths = Helper.getMonthsBetweenWithTime(startDateTimeInMillis, endDateTimeInMillis);

		for (int i = 0; i < bookedMonths.size(); i++) {

			StandardRentPayment payment = new StandardRentPayment();
			payment.setAmountPaid(new BigDecimal(property.getPrice()));
			payment.setBooking(updatedBooking);
			payment.setForMonth(bookedMonths.get(i));
			payment.setPaymentId("");
			payment.setPaymentType(BookingPaymentType.WALLET.value());
			payment.setStatus(BookingPaymentStatus.PENDING.value());
			payment.setPaymentTime("");

			standardRentPaymentDao.save(payment);

		}

		response.setResponseMessage("Property RENT Booking Successful!!!");
		response.setSuccess(true);

		return new ResponseEntity<CommonApiResponse>(response, HttpStatus.OK);
	}

	public ResponseEntity<CommonApiResponse> updateStandardBookingStatus(int bookingId, String status) {

		LOG.info("Request received for updating the property rent booking status");

		CommonApiResponse response = new CommonApiResponse();

		if (bookingId == 0) {
			response.setResponseMessage("missing input");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		StandardRentBooking booking = standardRentBookingDao.findById(bookingId).orElse(null);

		if (booking == null) {
			response.setResponseMessage("property booking not found!!!");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		booking.setStatus(status);

		StandardRentBooking updatedBooking = this.standardRentBookingDao.save(booking);

		if (updatedBooking == null) {
			response.setResponseMessage("Failed to update the booking status");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.INTERNAL_SERVER_ERROR);
		}

		response.setResponseMessage("Property Rent Booking updated successful");
		response.setSuccess(true);

		return new ResponseEntity<CommonApiResponse>(response, HttpStatus.OK);
	}

	public ResponseEntity<CommonApiResponse> checkPropertyRentAvailability(int propertyId, String startDate,
			String endDate) {

		LOG.info("Request received for check the property rent availability!!!");

		CommonApiResponse response = new CommonApiResponse();

		if (propertyId == 0 || startDate == null || endDate == null) {
			response.setResponseMessage("request is null");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		Property property = this.propertyService.getById(propertyId);

		if (property == null) {
			response.setResponseMessage("property not found!!!");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}
		String startMonth = startDate.split(" ")[0];
		Integer startYear = Integer.parseInt(startDate.split(" ")[1]);

		String endMonth = endDate.split(" ")[0];
		Integer endYear = Integer.parseInt(endDate.split(" ")[1]);

		LocalDateTime startDateTime = Helper.convertToDate(startMonth, startYear, true);
		LocalDateTime endDateTime = Helper.convertToDate(endMonth, endYear, false);

		String startDateTimeInMillis = Helper.convertToMillisString(startDateTime);
		String endDateTimeInMillis = Helper.convertToMillisString(endDateTime);

		List<StandardRentBooking> existingBookings = this.standardRentBookingDao
				.findByPropertyAndStatusAndStartDateLessThanEqualAndEndDateGreaterThanEqual(property,
						BookingStatus.APPROVED.value(), startDateTimeInMillis, endDateTimeInMillis);

		if (!CollectionUtils.isEmpty(existingBookings)) {
			response.setResponseMessage("Property Already booked in selected Range, you can check for other months!!!");
			response.setSuccess(false);
			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		response.setResponseMessage("Congralutions!!! Property Rent is Available in selected Range!!!");
		response.setSuccess(true);
		return new ResponseEntity<CommonApiResponse>(response, HttpStatus.OK);

	}

	public ResponseEntity<StandardRentBookingResponse> fetchAllStandardBookingsByStatus(String status) {

		LOG.info("Request received for fetching all property bookings by status");

		StandardRentBookingResponse response = new StandardRentBookingResponse();

		if (status == null) {
			response.setResponseMessage("missing status");
			response.setSuccess(false);

			return new ResponseEntity<StandardRentBookingResponse>(response, HttpStatus.BAD_REQUEST);
		}

		List<StandardRentBooking> bookings = new ArrayList<>();

		bookings = this.standardRentBookingDao.findByStatusOrderByIdDesc(status);

		if (CollectionUtils.isEmpty(bookings)) {
			response.setResponseMessage("No bookings found");
			response.setSuccess(false);

			return new ResponseEntity<StandardRentBookingResponse>(response, HttpStatus.OK);
		}

		response.setBookings(bookings);
		response.setResponseMessage("Bookings fetched successful");
		response.setSuccess(true);

		return new ResponseEntity<StandardRentBookingResponse>(response, HttpStatus.OK);
	}

	public ResponseEntity<StandardRentBookingResponse> fetchAllStandardBookingsByOwner(Integer ownerId, String status) {

		LOG.info("Request received for fetching all property bookings by ownwer");

		StandardRentBookingResponse response = new StandardRentBookingResponse();

		if (status == null || ownerId == 0) {
			response.setResponseMessage("missing input");
			response.setSuccess(false);

			return new ResponseEntity<StandardRentBookingResponse>(response, HttpStatus.BAD_REQUEST);
		}

		List<StandardRentBooking> bookings = new ArrayList<>();

		User owner = this.userService.getUserById(ownerId);

		if (owner == null || !owner.getRole().equals(UserRole.ROLE_OWNER.value())) {
			response.setResponseMessage("Owner Not Found");
			response.setSuccess(false);
			return new ResponseEntity<StandardRentBookingResponse>(response, HttpStatus.BAD_REQUEST);
		}

		bookings = this.standardRentBookingDao.findByPropertyOwnerAndStatusOrderByIdDesc(owner, status);

		if (CollectionUtils.isEmpty(bookings)) {
			response.setResponseMessage("No bookings found");
			response.setSuccess(false);

			return new ResponseEntity<StandardRentBookingResponse>(response, HttpStatus.OK);
		}

		response.setBookings(bookings);
		response.setResponseMessage("Bookings fetched successful");
		response.setSuccess(true);

		return new ResponseEntity<StandardRentBookingResponse>(response, HttpStatus.OK);
	}

	public ResponseEntity<StandardRentBookingResponse> fetchAllStandardBookingsByGuest(Integer guestId, String status) {

		LOG.info("Request received for fetching all property bookings by guest");

		StandardRentBookingResponse response = new StandardRentBookingResponse();

		if (status == null || guestId == 0) {
			response.setResponseMessage("missing input");
			response.setSuccess(false);

			return new ResponseEntity<StandardRentBookingResponse>(response, HttpStatus.BAD_REQUEST);
		}

		List<StandardRentBooking> bookings = new ArrayList<>();

		User guest = this.userService.getUserById(guestId);

		if (guest == null || !guest.getRole().equals(UserRole.ROLE_GUEST.value())) {
			response.setResponseMessage("Guest Not Found");
			response.setSuccess(false);
			return new ResponseEntity<StandardRentBookingResponse>(response, HttpStatus.BAD_REQUEST);
		}

		bookings = this.standardRentBookingDao.findByGuestAndStatusOrderByIdDesc(guest, status);

		if (CollectionUtils.isEmpty(bookings)) {
			response.setResponseMessage("No bookings found");
			response.setSuccess(false);

			return new ResponseEntity<StandardRentBookingResponse>(response, HttpStatus.OK);
		}

		response.setBookings(bookings);
		response.setResponseMessage("Bookings fetched successful");
		response.setSuccess(true);

		return new ResponseEntity<StandardRentBookingResponse>(response, HttpStatus.OK);
	}

	public ResponseEntity<CommonApiResponse> payForRentBooking(int userId, int bookingId, int paymentId) {

		LOG.info("Request received for making the booking payment for the month");

		String currentTime = String
				.valueOf(LocalDateTime.now().atZone(ZoneId.systemDefault()).toInstant().toEpochMilli());
		
		CommonApiResponse response = new CommonApiResponse();

		if (userId == 0 || bookingId == 0 || paymentId == 0) {
			response.setResponseMessage("missing input");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		User user = this.userService.getUserById(userId);

		if (user == null || !user.getRole().equals(UserRole.ROLE_GUEST.value())) {
			response.setResponseMessage("Guest not found!!!");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		StandardRentBooking booking = this.standardRentBookingDao.findById(bookingId).orElse(null);

		if (booking == null) {
			response.setResponseMessage("Rent Booking not found!!!");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		if (booking.getGuest().getId() != userId) {
			response.setResponseMessage("Rent Booking not belongs to Guest!!!");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		User owner = userService.getUserById(booking.getProperty().getOwner().getId());

		List<StandardRentPayment> payments = booking.getPayments();

		if (CollectionUtils.isEmpty(payments)) {
			response.setResponseMessage("PG Booking payments not found!!!");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		boolean isSelectedPaymentEntryPresent = false;

		StandardRentPayment bookingPayment = null;

		for (StandardRentPayment payment : payments) {
			if (paymentId == payment.getId()) {
				isSelectedPaymentEntryPresent = true;
				bookingPayment = payment;
				break;
			}
		}

		if (!isSelectedPaymentEntryPresent) {
			response.setResponseMessage("Rent Booking payment entry not found!!!");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		if (user.getWalletAmount().compareTo(booking.getMonthlyRent()) < 0) {
			response.setResponseMessage("Insufficient Fund in Wallet!!!");
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		bookingPayment.setAmountPaid(booking.getMonthlyRent());
		bookingPayment.setStatus(BookingPaymentStatus.PAID.value());
		bookingPayment.setPaymentId(Helper.generateBookingPaymentId());
		bookingPayment.setPaymentTime(currentTime);

		user.setWalletAmount(user.getWalletAmount().subtract(booking.getMonthlyRent()));
		owner.setWalletAmount(owner.getWalletAmount().add(booking.getMonthlyRent()));

		this.userService.updateUser(user);
		this.userService.updateUser(owner);

		StandardRentPayment updatedPayment = this.standardRentPaymentDao.save(bookingPayment);

		if (updatedPayment == null) {
			response.setResponseMessage("Failed to make the Payment for the Month " + bookingPayment.getForMonth());
			response.setSuccess(false);

			return new ResponseEntity<CommonApiResponse>(response, HttpStatus.BAD_REQUEST);
		}

		response.setResponseMessage("Payment for the month " + bookingPayment.getForMonth() + " is Successful!!!");
		response.setSuccess(true);

		return new ResponseEntity<CommonApiResponse>(response, HttpStatus.OK);
	}

}
