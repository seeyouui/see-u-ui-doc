---
layout: doc
outline: deep
title: Changelog
titleTemplate: SeeYouUI - Changelog
description: SeeYouUI Component Library Changelog
iframeSrc: /pages/index/index
---

# Changelog

> Log Legend: <Badge type="info" text="Modified" /> <Badge type="tip" text="Added" /> <Badge type="warning" text="Fixed" /> <Badge type="danger" text="Removed" />

## Unreleased

> > - <Badge type="tip" text="Added" /> Add RentCard with property/unit title, contract number and copy, landlord/agent, monthly rent and currency, lease period, next due date, address, active/dueSoon/overdue/renewing/ended statuses, view details and pay rent buttons while due soon or overdue, view details and renew buttons while active or renewing, and a view details button while ended (see-u-ui #313)

> > - <Badge type="warning" text="Fixed" /> Barrage: null, undefined or non-object entries in list and null or undefined arguments to add() are ignored, and a non-array list is treated as empty; rows, duration, height or fontSize that is NaN, infinite, 0 or negative falls back to the default, and a fractional rows is floored; an infinite item speed is treated as 1; pending list items are pushed when autoPlay turns from false to true; items with duplicate ids are independent, so ending one does not remove the other; calling add() after unmount is ignored (see-u-ui #312)

> > - <Badge type="tip" text="Added" /> Add GymCard with venue name, card/booking code and copy, class/plan title, coach, time/validity period, remaining sessions/days, location, active/booked/checkedIn/completed/expired/frozen statuses, cancel booking and check-in buttons while booked, view details and book buttons while active, view details and renew buttons while expired, view details and unfreeze buttons while frozen, and view details and review buttons while checked in or completed (see-u-ui #309)

> > - <Badge type="warning" text="Fixed" /> CheckIn: the check-in button and day items are focusable, and day items have button semantics and an accessible label; the check-in button is removed from the tab order when checked today or disabled, and day items are removed from the tab order when disabled; on H5, Enter or Space checks in or clicks a day item, Space no longer scrolls the page and repeated key presses are ignored; null or non-object entries in days are skipped (see-u-ui #311)

> > - <Badge type="warning" text="Fixed" /> ContactEdit: the save and delete buttons are focusable, and a disabled save button is removed from the tab order; on H5, Enter or Space saves or deletes, Space no longer scrolls the page and repeated key presses are ignored; a null or non-object modelValue is treated as an empty contact; validation no longer throws when name or tel is a number; spaces in the tel are ignored during validation (see-u-ui #310)

> > - <Badge type="warning" text="Fixed" /> AddressEdit: the area row and the save and delete buttons are focusable, and a disabled save button is removed from the tab order; on H5, Enter or Space opens the area picker, saves or deletes, Space no longer scrolls the page and repeated key presses are ignored; the accessible label of the area row now uses the selected area; a null or non-object modelValue is treated as an empty address; validation no longer throws when name, tel, detail or postal code is a number; a whitespace-only area fails validation; spaces in the tel are ignored during validation; an invalid postal code is reported when the postal field is shown and filled with something other than 6 digits (see-u-ui #308)

> > - <Badge type="tip" text="Added" /> Add ExamCard with exam title, exam code and copy, subject/category, start/end time and duration, question count, score and pass score, upcoming/ongoing/grading/passed/failed/missed statuses, an enter exam button while ongoing, view details and remind buttons while upcoming, a view report button while passed, view report and retake buttons while failed, view details and retake buttons while missed, and a view details button while grading (see-u-ui #305)

> > - <Badge type="warning" text="Fixed" /> SubmitBar: a negative, NaN, infinite or non-numeric price is shown as 0.00; decimalLength falls back to 2 when it is NaN, Infinity or non-numeric and is treated as 0 when negative, a fractional value is floored and the maximum is 100, so rendering no longer throws; a null label, currency or buttonText falls back to the default text (see-u-ui #307)
> > - <Badge type="warning" text="Fixed" /> ContactList: contact items have a roving tabindex, and contacts whose isDisabled is true are removed from the tab order; the edit and add buttons are focusable; on H5 Enter or Space selects a contact, edits or adds without scrolling the page on Space and ignoring repeated keys, and Arrow keys, Home and End move focus without changing the selection; clicking or activating a disabled contact still emits onClickItem but does not change the selection; a list that is not an array is treated as empty, and null or non-object entries are ignored (see-u-ui #306)
> > - <Badge type="warning" text="Fixed" /> AddressList: address items have a roving tabindex, and disabled items are removed from the tab order; the edit and add buttons are focusable; on H5 Enter or Space selects an address, edits or adds without scrolling the page on Space and ignoring repeated keys, and Arrow keys, Home and End move focus without changing the selection; a list or disabledList that is not an array is treated as empty, and null or non-object entries are ignored (see-u-ui #304)
> > - <Badge type="warning" text="Fixed" /> CartBar: the select-all checkbox and the checkout and delete buttons have a tabindex and are removed from the tab order when disabled or unavailable, and the checkbox exposes aria-disabled; on H5 Enter or Space toggles select all, checks out or deletes without scrolling the page on Space and ignoring repeated keys; select-all clicks are ignored when disabled, including calls through the exposed toggleAll; a NaN, infinite or negative checkedCount is treated as 0, and a fractional checkedCount is floored; totalPrice shows 0.00 when it is negative, NaN, Infinity or non-numeric; a null currency renders as empty (see-u-ui #303)
> > - <Badge type="tip" text="Added" /> Add PrescriptionCard with prescription title/diagnosis, prescription number and copy, patient name, doctor and department, issue and expiry dates, medication summary and item count, amount, pending/approved/dispensed/expired/rejected statuses, a buy/dispense button while approved, view details and reorder buttons while dispensed or expired, and a view details button while pending or rejected (see-u-ui #301)

> > - <Badge type="warning" text="Fixed" /> AmountInput: the field can be focused with Tab unless disabled and the clear button is focusable; on H5 Enter or Space opens the keyboard or clears the value without scrolling the page on Space and ignoring repeated keys; clear is emitted once when tap and click both fire for the same click; disabled and readonly are inherited from a parent Form; decimals falls back to 2 when it is NaN, Infinity or negative, and a fractional decimals is floored; a max or min that is NaN, Infinity, non-numeric or negative is ignored; a non-numeric, multi-dot or extra leading-zero modelValue is sanitized for display and input (see-u-ui #302)

> > - <Badge type="warning" text="Fixed" /> CityLocate: the locate button, hot, recent and list city chips and index letters have button semantics and a tabindex, and on H5 Enter or Space activates them without scrolling the page on Space and ignoring repeated keys; hotCities or cities renders safely when it is not an array or contains null or entries missing id or name; invalid entries in cached history are skipped and history stored as an array is read; maxHistory falls back to 10 when it is NaN, Infinity or negative, and a fractional maxHistory is floored; locate results and permission dialog callbacks returned after unmount are ignored, and repeated taps on the locate button while locating do not start another locate (see-u-ui #300)

> > - <Badge type="tip" text="Added" /> Add ClinicCard with hospital and department, doctor name and title, visit/queue number and copy, patient, appointment time, room/floor, consultation fee, booked/waiting/inProgress/completed/canceled/missed statuses, cancel and check-in buttons while booked, a view queue button while waiting, a view details button while in progress, view report and rebook buttons while completed, and view details and rebook buttons while canceled or missed (see-u-ui #299)

> > - <Badge type="warning" text="Fixed" /> Coupon: the action button has button semantics, aria-disabled and a tabindex, and is removed from the tab order when disabled, received, used or expired; on H5, Enter or Space activates the button without triggering the card click, both the card and button respond to click as well as tap while emitting each click once; card clicks are ignored when the coupon is used or expired and aria-disabled is exposed on the card; NaN or infinite amounts and null text fields are not rendered as text; an unknown status or type falls back to available and primary (see-u-ui #298)

> > - <Badge type="tip" text="Added" /> Add ChargingCard with station name, charger code and copy, connector type, power, battery SOC percentage bar, energy, duration, fee, idle/charging/completed/fault/reserved statuses, reserve and start buttons while idle, a stop button while charging, view details and pay buttons while completed, view details and report buttons while fault, and cancel and start buttons while reserved (see-u-ui #296)

> > - <Badge type="warning" text="Fixed" /> Code: the container can be focused with Tab, is removed from the tab order when disabled, and exposes aria-disabled and aria-readonly; the hidden input is no longer a separate tab stop, and the container moves focus to it when it receives focus; on H5, when the container has focus, Backspace deletes the last character and Escape or Delete clears the value, and these keys are ignored when disabled or readonly; length falls back to 4 when it is NaN, Infinity, 0, negative or null, and a fractional length is floored, instead of throwing Invalid array length; a numeric modelValue is displayed, null or NaN is treated as empty, and a value longer than length is truncated; gap falls back to 10 when it is NaN, Infinity or negative; an unknown size or type falls back to default and box (see-u-ui #297)

> > - <Badge type="warning" text="Fixed" /> Textarea: the clear button has button semantics, an aria-label and a tabindex, can be activated with Enter or Space on H5, and no longer blurs the textarea when pressed; a null, undefined or NaN modelValue is treated as empty, and a numeric modelValue is shown as text; maxlength is treated as unlimited when it is NaN, Infinity, null or not positive, a fractional maxlength is floored, and input is truncated to the normalized maxlength; rows falls back to 3 when it is NaN, Infinity or smaller than 1, and a fractional rows is floored (see-u-ui #295)

> > - <Badge type="tip" text="Added" /> Add CourseCard with course title, course code and copy, instructor, category/tag, schedule/next class, completed/total lessons and progress percentage bar, notStarted/learning/completed/expired statuses, a start button while not started, a continue button while learning, review and certificate buttons while completed, and view details and renew buttons while expired (see-u-ui #294)

> > - <Badge type="tip" text="Added" /> Add DeviceCard with device name, device ID / SN and copy, room/location, model and firmware, battery and signal levels, last active time, online/offline/fault/upgrading/standby statuses, toggle and control buttons while online or standby, diagnose and reconnect buttons while offline or fault, and a view details button while upgrading (see-u-ui #293)

> > - <Badge type="warning" text="Fixed" /> PasswordInput: the container can be focused with Tab, moves focus to the inner input when it receives focus, is removed from the tab order when disabled, and exposes aria-disabled and aria-readonly; on H5, when the container has focus, Backspace deletes the last digit and Escape or Delete clears the value, these keys are ignored when disabled or readonly, and repeated Escape or Delete from a held key does not trigger again; the container state inherits disabled and readonly from a parent Form; length falls back to 6 when it is NaN, Infinity, 0, negative or null, and a fractional length is floored, instead of throwing Invalid array length; a numeric modelValue is displayed, null or undefined is treated as empty, array values are joined, and a value longer than length is truncated; gap falls back to 16 when it is NaN, Infinity or negative (see-u-ui #292)

> > - <Badge type="warning" text="Fixed" /> Sku: the close button and enabled spec options can be focused with Tab, and disabled or sold-out spec options and currently unavailable add-to-cart and buy buttons are removed from the tab order; on H5, Enter or Space selects a spec option, closes, adds to cart or buys, Space no longer scrolls the page, and repeated keydown from a held key does not trigger again; no error is thrown when skuTree or skuList is null or not an array, a tree item, spec value or sku item is null, a tree values list is not an array, a sku specs value is null, or goods is null; a modelValue that is not an array is treated as no selection; startSaleNum falls back to 1 when it is NaN, Infinity, negative or 0, and a fractional startSaleNum is floored; num falls back to the start sale quantity when it is NaN, Infinity, 0, negative or null, a fractional num is floored, and once a sku is matched num is clamped to the stock or quota limit (see-u-ui #291)

> > - <Badge type="tip" text="Added" /> Add OvertimeCard with overtime title, overtime number and copy, applicant, start/end time and hours, compensation type (overtime pay / comp off), reason, pending/approved/rejected/canceled statuses, a withdraw button for the applicant or reject and approve buttons for the approver while pending, and a view details button otherwise (see-u-ui #290)

> > - <Badge type="warning" text="Fixed" /> Input: the clear and password toggle buttons have button semantics and an aria-label and can be focused with Tab, and the password toggle exposes aria-pressed; on H5, Enter or Space clears the value or toggles password visibility, Space no longer scrolls the page, and repeated keydown from a held key does not trigger again; pressing the clear button no longer blurs the input and removes the button before the click, so the click clears normally; clear and toggle are ignored when the input is disabled or readonly, including from a parent Form; maxlength is treated as unlimited when it is NaN, Infinity or not positive, and a fractional maxlength is floored; number and digit input and input with a formatter are also truncated to maxlength; a NaN modelValue is shown as empty instead of NaN; an empty string is shown when formatter returns null or undefined, and the raw value is shown when it throws (see-u-ui #289)

> > - <Badge type="tip" text="Added" /> Add ShiftCard with shift title, shift code and copy, date and weekday, start/end time and duration, location/post, assignee, handoff note, upcoming/onDuty/completed/swapped/off statuses, request change and swap buttons while upcoming, handoff and check in buttons while on duty, and a view details button while completed, swapped or off (see-u-ui #288)

> > - <Badge type="warning" text="Fixed" /> CountDown: shows 00:00:00 instead of NaN:NaN:NaN when time is NaN, Infinity, not a number or negative; a non-finite endTime is treated as not provided; reset treats NaN or Infinity as 0; when time, endTime or serverTime changes while the countdown is running it keeps counting instead of stopping at the new duration, stays paused when it changes while paused, and does not start when it never started; format matches tokens as whole runs of the same letter, so unknown runs such as sss are shown literally instead of being split into ss plus s, and SS shows centiseconds (see-u-ui #287)

> > - <Badge type="tip" text="Added" /> Add ParcelCard with courier, tracking number and copy, pickup code, locker/station location, recipient, arrival and overdue time, inTransit/arrived/pickedUp/overdue/returned statuses, a track button while in transit, show code and pick up buttons while arrived or overdue, and a view details button while picked up or returned (see-u-ui #286)

> > - <Badge type="warning" text="Fixed" /> Area: the cancel and confirm buttons and options can be focused with Tab, each column uses a roving tabindex so only the selected enabled option of that column, or the first enabled option when none is selected, is in the tab order, disabled options are removed from the tab order, and each column has listbox semantics; on H5, Enter or Space selects an option, cancels or confirms, Space no longer scrolls the page, repeated keydown from a held key does not trigger again, ArrowUp, ArrowDown, Home and End move focus between enabled options in the same column, and Escape cancels and closes; placeholder columns are shown when options is null or not an array, null or non-object options are ignored, and children that are not an array are treated as having no children, instead of throwing; a non-object areaList is ignored and options is used instead, and province_list, city_list or county_list that are not objects are treated as empty; a modelValue that is not an array is treated as no selection, instead of throwing; columnsNum falls back to 3 when it is null, an empty string or not finite, a fractional columnsNum is floored, and it uses 2 columns when smaller than 2 and 3 columns when larger than 3 (see-u-ui #285)

> > - <Badge type="tip" text="Added" /> Add VehicleCard with brand/model, plate number and copy, driver, mileage, fuel/battery level, inspection and insurance expiry, available/inUse/reserved/maintenance/offline statuses, a reserve button while available, report issue and return buttons while in use, a cancel reservation button while reserved, and a view details button while in maintenance or offline (see-u-ui #284)
> > - <Badge type="warning" text="Fixed" /> CheckList: options can be focused with Tab and use a roving tabindex, so only the first selected enabled option, or the first enabled option when none is selected, is in the tab order, and disabled options are removed from the tab order; on H5, Enter or Space toggles an option, Space no longer scrolls the page, repeated keydown from a held key does not trigger again, and Arrow keys, Home and End move focus between enabled options; new isDisabled and isReadonly props inherit disabled and readonly from a parent Form, and a disabled or readonly list does not change its selection on click or key press and removes all options from the tab order; no options are rendered when options is null or not an array, instead of rendering each character of a string as an option, and null or non-object options are ignored instead of throwing; in single mode, when modelValue is an array only the first value is shown as selected; a fractional max is floored (see-u-ui #283)

> > - <Badge type="tip" text="Added" /> Add AssetCard with name, asset code and copy, category, model, custodian, department, location, purchase date, value, inUse/idle/maintenance/lentOut/scrapped statuses, borrow and claim buttons while idle, repair and return buttons while in use or lent out, and a view details button while in maintenance or scrapped (see-u-ui #282)

> > - <Badge type="warning" text="Fixed" /> Filter: the close button, enabled options, reset and confirm can be focused with Tab, and disabled options are removed from the tab order; on H5, Enter or Space toggles an option, resets, confirms or closes, Space no longer scrolls the page, repeated keydown from a held key does not trigger again, and Escape inside the panel closes it; no groups are rendered when groups is null or not an array, instead of throwing; null or non-object groups and null or non-object options are ignored, and non-array options of a group are treated as an empty list; a modelValue that is not an object is treated as an empty draft; when a single-select group receives an array only the first value is shown as selected, and when a multiple-select group receives a scalar it is treated as one selected value and kept when another option is selected (see-u-ui #281)

> > - <Badge type="warning" text="Fixed" /> SortButton: the sort button can be focused with Tab and leaves the tab order when disabled; on H5, Enter or Space cycles the order, Space no longer scrolls the page, and repeated keydown from a held key does not trigger again; a modelValue other than an empty string, asc or desc, such as a different letter case or a number, is treated as unsorted, so the text no longer shows the active color while being announced as unsorted, and the next click switches to ascending (see-u-ui #280)

> > - <Badge type="tip" text="Added" /> Add WorkOrderCard with title, order number and copy, priority (low/medium/high/urgent), category, reporter, assignee, created and due time, description, open/processing/resolved/closed/canceled statuses, accept and start buttons while open, resolve and complete buttons while processing, and view details and reopen buttons when resolved, closed or canceled (see-u-ui #279)

> > - <Badge type="warning" text="Fixed" /> TimeSelect: the trigger, clear button, cancel button and options can be focused with Tab, options use a roving tabindex so only the selected enabled option, or the first enabled option, is in the tab order, and disabled options are removed from the tab order; on H5, Enter or Space opens or closes the panel, clears, cancels or selects an option, ArrowUp or ArrowDown on the trigger opens the panel, Arrow keys, Home and End move focus between options while skipping disabled ones, Escape inside the panel closes it, Space no longer scrolls the page, and repeated keydown from a held key does not trigger again; add an isReadonly prop and inherit disabled and readonly from a parent Form, so a readonly or disabled control does not open the panel or show the clear button, and the trigger leaves the tab order; step falls back to 30 minutes when it is NaN, infinite, 0, negative, smaller than 1 or not a number, instead of generating many options at 1 minute intervals, and a fractional step is floored; start and end are swapped when start is later, instead of generating no options; an unparsable start or end falls back to the default 09:00 or 18:00 (see-u-ui #278)

> > - <Badge type="tip" text="Added" /> Add VisitorCard with visitor name, company, phone, visit number/pass code and copy, host, visit time, location/gate, purpose, pending/approved/checkedIn/completed/rejected/expired statuses, a cancel button for the visitor or reject and approve buttons for the approver while pending, show pass and check-in buttons when approved, and a view details button otherwise (see-u-ui #277)

> > - <Badge type="tip" text="Added" /> Add TripCard with trip title, trip number and copy, applicant, departure and destination cities, start and end dates, duration, transport, budget, purpose, pending/approved/rejected/ongoing/completed/canceled statuses, a withdraw button for the applicant or reject and approve buttons for the approver while pending, and a view details button otherwise (see-u-ui #276)

> > - <Badge type="warning" text="Fixed" /> Grid: clickable grid items get button semantics and a tabindex so they can be focused with Tab; on H5, Enter or Space activates a clickable grid item, Space no longer scrolls the page, repeated keydown from a held key does not trigger again, and non-clickable items are unchanged; columns falls back to 4 when it is NaN, infinite, 0, negative or not a number, instead of dropping the item width or collapsing items to 0% width; a fractional columns value is floored (see-u-ui #275)

> > - <Badge type="warning" text="Fixed" /> DatetimePicker: the trigger and the toolbar cancel and confirm buttons get button semantics, the trigger gets aria-expanded and aria-disabled, and a disabled or readonly trigger is removed from the tab order; on H5, Enter or Space opens, confirms or cancels, Space no longer scrolls the page, repeated keydown from a held key does not trigger again, and Escape inside the popup cancels; minDate and maxDate are swapped when minDate is later, instead of leaving the month column empty; an invalid minDate or maxDate falls back to the default boundary instead of being treated as today; the wheels show the clamped value when modelValue is outside minDate and maxDate; a day that overflows its month, such as 2026-02-31, is clamped to the last day of that month instead of rolling into the next month; an Invalid Date modelValue falls back to today instead of emitting Invalid Date; time mode parses HH:mm strings, and MM-DD strings in month-day mode keep their month and day instead of being parsed as year 2001 and reset to minDate (see-u-ui #274)

> > - <Badge type="warning" text="Fixed" /> ShareSheet: enabled options and the cancel button are focusable, and disabled options are removed from the tab order; on H5, Enter or Space selects an enabled option or activates cancel, Space no longer scrolls the page, and repeated keydown from a held key does not trigger again; no options are rendered when options is null or not an array, instead of rendering a string character by character; null or non-object entries and null or non-array rows in single-row or multi-row options are hidden instead of throwing while rendering, and later options keep their index in onSelect; columnNum falls back to 4 per row when it is NaN, infinite, 0 or negative, and is floored when fractional; native share results that arrive after unmount no longer emit events (see-u-ui #273)

> > - <Badge type="tip" text="Added" /> Add AttendanceCard with date/shift title, location/Wi-Fi label, clock-in and clock-out times, work duration, note, pending/normal/late/early/absent/leave statuses, a clock-in button before clock-in and a clock-out button after clock-in while pending, supplement and appeal buttons for late, early leave or absent, and a view details button for normal or on leave (see-u-ui #272)
> > - <Badge type="warning" text="Fixed" /> Calendar: add grid semantics to each month and gridcell semantics with aria-selected, aria-disabled and aria-label to date cells, use a roving tabindex so only the first selected enabled date, or the first enabled date, is in the tab order, remove disabled, readonly and out-of-range dates from the tab order, support Enter or Space on H5 to select a date and Arrow, Home and End to move focus between enabled dates without changing the selection, add button semantics and aria-disabled to the confirm button and confirm with Enter or Space on H5, fall back to the default 6 months when monthsCount is NaN, infinite, zero or negative, floor a fractional monthsCount and render at most 120 months, normalize firstDayOfWeek outside 0-6 by modulo 7, swap minDate and maxDate when minDate is later than maxDate instead of disabling every date, keep the default day when formatter returns null or a non-object, and order a reversed range modelValue by time and use only the first two dates when it has more than two (see-u-ui #271)

> > - <Badge type="warning" text="Fixed" /> ActionSheet: add button semantics to action items and the cancel button, mark disabled or loading items with aria-disabled and loading items with aria-busy, remove disabled and loading items from the tab order, support Enter or Space on H5 to select an enabled item or cancel while preventing the default Space scroll and ignoring repeated keydown events, render no items when actions is null or not an array instead of rendering a string one character per item, and hide null or non-object action entries while keeping the original index of later items in onSelect instead of throwing when reading a null entry (see-u-ui #270)

> > - <Badge type="tip" text="Added" /> Add MeetingCard with meeting title, meeting ID with copy, organizer, start/end time, duration, room/location or online meeting label, attendee count, upcoming/ongoing/ended/canceled statuses, cancel and join/check-in buttons while upcoming, a join/check-in button while ongoing and a view details button when ended or canceled (see-u-ui #269)
> > - <Badge type="warning" text="Fixed" /> Cascader: add button semantics with aria-expanded and aria-disabled to the trigger, remove a disabled or readonly trigger from the tab order, add tablist / tab semantics with aria-selected to tabs and listbox / option semantics with aria-selected and aria-disabled to options, use a roving tabindex for options and tabs, remove disabled options from the tab order, support Enter or Space on H5 to open the panel, select options, switch tabs and use the toolbar buttons, move focus between options with Arrow, Home and End while skipping disabled options, go back a level with ArrowLeft on an option, switch levels with Left and Right on a tab, cancel and close the panel with Escape on H5 and remove the listener on close or unmount, render an empty panel when options is null or not an array, hide null or non-object entries in options and children, treat a string or number modelValue as a single level path, and treat a non-array lazyLoad result as an empty list (see-u-ui #268)

> > - <Badge type="tip" text="Added" /> Add LeaveCard with leave type/title, leave number with copy, applicant, start/end time, duration, reason, pending/approved/rejected/canceled statuses, a withdraw button for the applicant or reject and approve buttons for the approver while pending and a view details button otherwise (see-u-ui #267)
> > - <Badge type="warning" text="Fixed" /> TreeSelect: add listbox semantics and aria-multiselectable to the right panel, with a roving tabindex so only the selected enabled option, or the first enabled option, is in the tab order, and disabled options are removed from the tab order; support Arrow keys, Home and End on H5 to move focus between options, skipping disabled options and wrapping around, and Enter / Space to select an option while preventing Space from scrolling the page; render no navigation and no options when items is null or not an array, replace null navigation entries with a disabled placeholder so later indexes stay the same, treat non-array children as empty, and hide null or non-object option entries; show the first navigation when mainActiveIndex is NaN or not finite, and floor a fractional mainActiveIndex; match numeric and numeric-string ids; show only the first value as selected when single mode receives an array (see-u-ui #266)

> > - <Badge type="tip" text="Added" /> Add ExpenseCard with title, expense number with copy, applicant, category, date, amount, item count, note, draft/pending/approved/rejected/paid statuses, edit and submit buttons for draft, view details and edit buttons for rejected and a view details button otherwise (see-u-ui #265)

> > - <Badge type="warning" text="Fixed" /> CheckButton: enabled buttons can receive focus, and disabled buttons and a disabled group are removed from the tab order; support Enter / Space on H5 to toggle a button while preventing Space from scrolling the page, and repeated keydown events from a held key do not toggle again; render an empty group when options is null or not an array, and hide null or non-object option entries; treat a scalar modelValue in multiple mode as one selected value, so it stays selected and counts toward max when another button is chosen; show only the first value as selected when single mode receives an array (see-u-ui #264)

> > - <Badge type="tip" text="Added" /> Add ApprovalCard with title, approval number with copy, applicant, application time, amount, reason, pending/approved/rejected/withdrawn statuses, reject and approve buttons while pending and a view details button otherwise (see-u-ui #263)

> > - <Badge type="warning" text="Fixed" /> Subsection: add tablist semantics to the root and tab semantics, aria-selected and aria-disabled to each option, with a roving tabindex so only the selected enabled option, or the first enabled option when the selected one is unavailable, is in the tab order; support Arrow keys, Home and End on H5 to move between options, skipping disabled options and wrapping around, and Enter / Space to activate an option while preventing Space from scrolling the page; render an empty list when options is null or not an array, and hide null or non-object option entries; size the pill slider by the visible options so hidden entries no longer shift it (see-u-ui #262)

> > - <Badge type="tip" text="Added" /> Add InsuranceCard with policy name, policy number with copy, insured, coverage period, coverage, premium, days left, pending/active/expired/surrendered statuses and action button (see-u-ui #261)
> > - <Badge type="warning" text="Fixed" /> Steps: make steps focusable when clickable, and support Enter / Space to activate a reachable step on H5 while preventing Space from scrolling the page; remove future steps from the tab order and mark them aria-disabled when free jump is off; render an empty list when steps is null or not an array, and no longer throw when a step entry is null while keeping the indexes of later steps; treat a NaN modelValue as step 0 and floor a fractional modelValue so one step is in process (see-u-ui #260)

> > - <Badge type="warning" text="Fixed" /> Pagination: add button semantics and a tabindex to the prev, next, page and size-changer buttons, remove disabled buttons and the ellipsis from the tab order, and mark the current page with aria-current; support Enter / Space to activate on H5 while preventing Space from scrolling the page; no longer change the page when a page button is clicked while disabled, and no longer re-emit when the current page is clicked; clamp the current page to the valid range, treat 0, negative values and NaN as the first page, and let prev / next move back into range from an out-of-range page; treat a NaN or negative total as 0, fall back to the default page size when pageSize is 0, negative or NaN, and fall back to the default maxPages when it is invalid; ignore invalid size options and a non-array pageSizeOptions, and render number mode for an unknown mode (see-u-ui #259)

> > - <Badge type="tip" text="Added" /> Add ContractCard with contract name, contract number with copy, party, term, amount, signing progress, draft/pending/active/expired/terminated statuses and action button (see-u-ui #258)
> > - <Badge type="warning" text="Fixed" /> Sidebar: use a roving tabindex so only the selected enabled item (or the first enabled item when the selected item is missing or disabled) is focusable, and remove disabled items from the tab order; support Enter / Space to activate on H5 while preventing Space from scrolling the page; move and activate with arrow keys, Home and End between enabled items, skipping disabled items, wrapping around and moving focus; prefer a matching item name over an index when a name equals another item's index, so only one item is selected; render an empty list when items is null or not an array, and ignore null entries while keeping the indexes of the following items (see-u-ui #257)

> > - <Badge type="tip" text="Added" /> Add BillCard with bill title, bill number with copy, billing period, amount due, due date, overdue days, unpaid/paid/overdue/refunded statuses and action button (see-u-ui #256)
> > - <Badge type="warning" text="Fixed" /> Tabbar: use a roving tabindex so only the selected enabled tab (or the first enabled tab when the selected tab is missing or disabled) is focusable, and remove disabled tabs from the tab order; support Enter / Space to activate on H5 while preventing Space from scrolling the page; move and activate with arrow keys, Home and End between enabled tabs, skipping disabled tabs, wrapping around and moving focus; make switchTab ignore disabled tabs and the current tab, and make it trigger only the click events for the center button without changing the selected value, matching a tap; render an empty bar instead of throwing when tabs is null or not an array (see-u-ui #255)

> > - <Badge type="tip" text="Added" /> Add WarrantyCard with product image, name, warranty number with copy, start and end dates, remaining days, progress, coverage, active/expiring/expired/claimed statuses and action button (see-u-ui #254)
> > - <Badge type="warning" text="Fixed" /> Radio: make a standalone radio focusable, and use a roving tabindex inside a RadioGroup (only the checked enabled radio is focusable, or the first enabled radio when none is checked); support Enter / Space to select on H5 while preventing Space from scrolling the page; inside a group, move and select with arrow keys, Home and End between enabled radios, skipping disabled / readonly radios, wrapping around and moving focus; propagate readonly from a parent Form to the RadioGroup and standalone radios; mark aria-readonly when readonly; no longer re-emit the group update when the already selected radio is chosen again from the keyboard (see-u-ui #253)

> > - <Badge type="tip" text="Added" /> Add TrainCard with train number, train type, departure date, departure/arrival times and stations, duration, day offset, gate, carriage, seat, seat class, passenger, fare, pending/ticketed/departed/arrived/refunded statuses and action button (see-u-ui #252)
> > - <Badge type="warning" text="Fixed" /> Checkbox: make checkboxes focusable (removed from the tab order when disabled or readonly, including when set by a parent Group / Form), support Enter / Space to toggle on H5 while preventing Space from scrolling the page, and ignore repeated keydown events from a held key; mark aria-readonly when readonly; no longer throw when the CheckboxGroup modelValue is null / undefined or a single non-array value; checkAll limited by max keeps checked items and fills up to max, and uncheckAll limited by min keeps min checked items; the all-checked / indeterminate state counts registered children only; re-register a child when its label changes, and keep a duplicated label registered after one instance with that label unmounts (see-u-ui #251)

> > - <Badge type="tip" text="Added" /> Add HotelCard with image, name, rating, room type, address, check-in/check-out dates, nights, rooms, guests, total price, pending/confirmed/checkedIn/completed/cancelled statuses and action button (see-u-ui #249)

> > - <Badge type="warning" text="Fixed" /> Collapse: add button semantics, aria-expanded, aria-disabled and a focusable state to item headers (disabled items are removed from the tab order), with Enter / Space to expand or collapse on H5; keep only the first expanded item when accordion mode receives multiple names, make expandAll / toggleAll expand only the first enabled item in accordion mode, and skip disabled items; drop the name of a dynamically removed expanded item and update v-model, and re-register an item when its name changes; treat a null / undefined modelValue as an empty array and a single name as a one-item array instead of throwing or splitting the string (see-u-ui #250)

> > - <Badge type="warning" text="Fixed" /> Switch: make the switch focusable (removed from the tab order when disabled or readonly, including when set by a parent Form), support Enter / Space to toggle on H5 while preventing Space from scrolling the page, ignore repeated keydown events from a held key; mark aria-disabled and aria-readonly when readonly comes from a parent Form; ignore clicks after unmount (see-u-ui #247)
> > - <Badge type="tip" text="Added" /> Add FlightCard with airline, flight number, departure/arrival airports and times, duration, stops, next-day marker, cabin, gate, seat, scheduled/boarding/departed/arrived/delayed/cancelled statuses and action button (see-u-ui #248)

> > - <Badge type="tip" text="Added" /> Add PointsCard with available points, member level, expiring points, expiry tip, upgrade progress, active/frozen/expired statuses and detail and redeem buttons (see-u-ui #246)

> > - <Badge type="warning" text="Fixed" /> Waterfall: no longer create the footer IntersectionObserver when the component unmounts before the deferred setup, when hasMore turns false, or when a newer setup / cleanup superseded it, avoiding observers created after unmount or leaked; keep only one observer when rebuilt twice within the same render cycle; ignore callbacks from replaced / disconnected observers and after unmount; no longer throw when the IntersectionObserver cannot be created; floor fractional column counts, fall back to 2 columns for invalid values such as NaN / Infinity, and render an empty list when list is not an array (see-u-ui #245)

> > - <Badge type="tip" text="Added" /> Add ReceiptCard with merchant, receipt number, time, item list, total amount, pending/issued/void statuses and action button (see-u-ui #244)

> > - <Badge type="warning" text="Fixed" /> Lazyload: no longer create an observer when the component unmounts before the deferred IntersectionObserver setup or when a newer setup / cleanup superseded it, avoiding observers created after unmount or leaked; skip observer creation when disabled before the deferred setup; ignore callbacks from replaced / disconnected observers and after unmount; render the content when the IntersectionObserver cannot be created instead of staying on the placeholder (see-u-ui #243)

> > - <Badge type="tip" text="Added" /> Add ParkingCard with plate, lot, entry time, duration, fee, parking/unpaid/paid/finished statuses and action button (see-u-ui #242)

> > - <Badge type="warning" text="Fixed" /> Dropdown: expose open no longer toggles an already open panel closed and ignores disabled items; raise the menu bar above the overlay so another menu item can be clicked to switch while a panel is open; close the panel and overlay when the open item is removed or becomes disabled; close the panel on Escape on H5 and remove the listener on unmount; add button semantics, aria-expanded, aria-disabled and a focusable state to menu items, with Enter / Space to expand or collapse on H5 (see-u-ui #241)

> > - <Badge type="tip" text="Added" /> Add TaskCard with reward text, progress, todo/doing/claimable/claimed statuses and action button (see-u-ui #240)

> > - <Badge type="warning" text="Fixed" /> Rate: make the slider focusable (removed from the tab order when disabled or readonly), support arrow keys on H5 to step by 1 star (0.5 with allowHalf), Home to clear and End to set the full score, clamp out-of-range and invalid values, and hide the half-star hit areas from assistive technology instead of exposing nested buttons (see-u-ui #239)
> > - <Badge type="tip" text="Added" /> Add Installment with plans, monthly amount and fee calculation, interest-free badge, v-model selection and confirm button (see-u-ui #238)

> > - <Badge type="warning" text="Fixed" /> ScratchCard: bind touchcancel on the mini program canvas and the H5 wrapper to end scratching, ignore touch events without points and use changedTouches when touches is empty, support canvas-relative coordinates on mini programs, emit onComplete only once per cycle when autoReveal is false, fall back to the default for an invalid threshold, reset the pressing state when a touch ends after being disabled mid-scratch, and stop async init after unmount (see-u-ui #237)

> > - <Badge type="tip" text="Added" /> Add InviteCard with invite code copy, invited count, total rewards, target progress, three statuses and invite button (see-u-ui #235)

> > - <Badge type="warning" text="Fixed" /> BackTop: add role=button, an ariaLabel accessible label and a focusable state, support Enter / Space to go back to top on H5, re-evaluate visibility from the latest scroll position when visibilityHeight changes, and ignore invalid scroll values and page scroll callbacks after unmount (see-u-ui #236)

> > - <Badge type="warning" text="Fixed" /> Anchor: on mini programs / App, measure anchor element positions and update the active item when scrollTop changes or the page scrolls (previously scrolling did not change the highlight outside H5), ignore stale measure results and results returned after unmount, and make anchor items focusable and activatable with Enter / Space (see-u-ui #234)

> > - <Badge type="tip" text="Added" /> Add QueueCard with store, number, queue type, parties ahead, estimated wait, now serving number, four statuses, cancel queue and refresh buttons (see-u-ui #233)

> > - <Badge type="warning" text="Fixed" /> Signature: bind touch and mouse drawing events on the canvas (touch drawing did not work before, and mini programs had no drawing input at all), ignore touch events without points so strokes no longer jump to the origin, end the current stroke on touchcancel, when disabled mid-draw or when the mouse is released outside the canvas, resolve CSS variable colors before canvas drawing, and find the real canvas inside the uni-app H5 wrapper (see-u-ui #232)

> > - <Badge type="tip" text="Added" /> Add BookingCard with date, time slot, location, contact, people, booking number, four statuses, cancel booking and details buttons (see-u-ui #231)

> > - <Badge type="warning" text="Fixed" /> Affix: cancel the pending scroll measure frame on unmount, ignore measure callbacks after unmount on both H5 and mini programs, re-measure the latest scroll position that arrived during a pending measure, re-measure when offsetTop, offsetBottom or container changes, and emit onChange(false) when disabled while fixed to the top or bottom (see-u-ui #230)

> > - <Badge type="tip" text="Added" /> Add GroupBuy with image, group price, original price, group size, member avatars, remaining count, time hint, join button and four statuses (see-u-ui #229)

> > - <Badge type="warning" text="Fixed" /> Fab: the trailing tap after a drag no longer blocks later clicks, cancel the pending drag frame on unmount or disable, and support activating with Enter or Space after focus (see-u-ui #227)

> > - <Badge type="tip" text="Added" /> Add FlashSale with image, sale price, original price, sold progress, time hint, buy button and four statuses (see-u-ui #228)

> > - <Badge type="tip" text="Added" /> Add RedPacket with sender, blessing, claimed amount, open button, four statuses and two themes (see-u-ui #226)

> > - <Badge type="warning" text="Fixed" /> Sticky: cancel the pending scroll measure frame on unmount, ignore measure callbacks after unmount on both H5 and mini programs, re-measure the latest scroll position that arrived during a pending measure, and re-measure when offsetTop or container changes (see-u-ui #225)

> > - <Badge type="tip" text="Added" /> Add TicketCard with time, venue, seat, grouped ticket code, four statuses, copy, use button and three themes (see-u-ui #224)

> > - <Badge type="warning" text="Fixed" /> ColorPicker: remove window mouse listeners and cancel pending move frames on unmount or when disabled mid-drag, ignore empty touch points that made the color jump to the origin, support pageX/pageY points, finish drags on touchcancel, keep hue when the bound value becomes black or gray, and make the panel, hue bar, alpha bar and swatches focusable with H5 keyboard adjustment (see-u-ui #223)

> > - <Badge type="tip" text="Added" /> Add Wallet card with balance, frozen amount, points, hide toggle, recharge and withdraw buttons and two themes (see-u-ui #222)

> > - <Badge type="warning" text="Fixed" /> Tabs: keep tab order when pane props change, skip disabled tabs when selecting a neighbor after removing the active tab, add roving tabindex and H5 arrow/Home/End keyboard navigation on role=tab items, and ignore measure and scroll frames after unmount (see-u-ui #221)

> > - <Badge type="tip" text="Added" /> Add CheckIn daily check-in card with streak, daily status and rewards, check-in button and checked state (see-u-ui #220)

> > - <Badge type="warning" text="Fixed" /> Slider: finish a quick tap released before track measurement completes, keep the value when measurement fails, support pageX/pageY touch points, remove document mouse listeners when disabled, fix decimal step floating point drift, and support H5 arrow/Home/End keyboard adjustment (see-u-ui #219)

> > - <Badge type="tip" text="Added" /> Add GiftCard gift card with masked card number, balance, face value, status, use button and three themes (see-u-ui #217)

> > - <Badge type="warning" text="Fixed" /> SwipeAction: snap back after a below-threshold release or touchcancel, compute continued drags from the current open offset, ignore empty touch points, cancel pending rAF and block action buttons while disabled, and support H5 Enter/Space activation on action buttons (see-u-ui #218)

> > - <Badge type="tip" text="Added" /> Add StoreCard store card with business status, distance, tags, call and navigate buttons (see-u-ui #215)

> > - <Badge type="warning" text="Fixed" /> Drag: reset `moved` after suppressing the trailing post-drag tap so subsequent clicks are not permanently blocked, cancel pending drag rAF on unmount/disable, and add H5 Enter/Space keyboard activation (see-u-ui #216)

> > - <Badge type="warning" text="Fixed" /> FloatingBubble: reset `moved` after suppressing the trailing post-drag tap so subsequent clicks are not permanently blocked, cancel pending drag rAF on unmount/disable, and add H5 Enter/Space keyboard activation (see-u-ui #214)

> > - <Badge type="tip" text="Added" /> Add MemberCard membership card with points, growth progress, action button and three themes (see-u-ui #213)

> > - <Badge type="warning" text="Fixed" /> FloatingPanel: cancel pending drag rAF in `onBeforeUnmount` and `snapTo`, ignore touch events with no touch points, and add H5 keyboard anchor stepping on the slider header (see-u-ui #212)

> > - <Badge type="tip" text="Added" /> Add AddressCard shipping address card with default and custom tags, arrow, edit button and empty state (see-u-ui #209)

> > - <Badge type="warning" text="Fixed" /> PullRefresh: guard `finish` and rAF callbacks in `onBeforeUnmount`, cancel pending drag state when `refreshing` becomes true externally mid-drag, and make `touching` reactive for track transitions (see-u-ui #211)

> > - <Badge type="warning" text="Fixed" /> Search: guard `doFocus` `nextTick` timer on unmount and rapid re-entry, respect disabled/readonly on input/cancel/search/focus, add H5 `target.value` fallback and a11y roles (see-u-ui #210)

> > - <Badge type="warning" text="Fixed" /> Tour: guard stale async measurement/scroll callbacks with a sequence counter and unmount check, clear scroll timers on completion/close/unmount, and allow upward pageScrollTo for targets above the viewport (see-u-ui #208)

> > - <Badge type="tip" text="Added" /> Add PickupCode pickup code card with grouped code, copy, status and pickup point info (see-u-ui #207)

> > - <Badge type="tip" text="Added" /> Add PayMethod payment method selector with icon, description, tag and disabled options (see-u-ui #206)

> > - <Badge type="warning" text="Fixed" /> Agreement: the checkbox is keyboard focusable and toggles with Space or Enter on H5, is removed from the tab order when disabled, and shake no longer creates timers after unmount (see-u-ui #205)

> > - <Badge type="warning" text="Fixed" /> AutoComplete: cancel the pending blur close when expose open reopens the panel within 150ms after blur, and ignore async suggestion results after unmount (see-u-ui #204)

> > - <Badge type="tip" text="Added" /> Add Delivery delivery method selector with description, fee and disabled options (see-u-ui #203)

> > - <Badge type="warning" text="Fixed" /> NoNetwork: ignore async network results and status callbacks after unmount so the retry timer cannot start after teardown (see-u-ui #202)

> > - <Badge type="tip" text="Added" /> Add CartBar cart bottom bar with select all, total, checkout and edit-mode delete (see-u-ui #201)

> > - <Badge type="warning" text="Fixed" /> Marquee: ignore measure and play after unmount and clear delay timers (see-u-ui #200)

> > - <Badge type="warning" text="Fixed" /> Picker: cancel the opposing open/close timers to prevent the popup bouncing back open after a fast close and reopen (see-u-ui #199)

> > - <Badge type="tip" text="Added" /> Add Refund refund progress card with amount, reason, copyable refund number and steps (see-u-ui #198)

> > - <Badge type="warning" text="Fixed" /> Select: cancel the open animation timer on close or unmount to prevent the dropdown bouncing back open (see-u-ui #197)


> > - <Badge type="tip" text="Added" /> Add Review product review card with anonymous name, stars, images, seller reply and like (see-u-ui #196)

> > - <Badge type="tip" text="Added" /> Add OrderCard order list card with status, item rows, total and default actions per status (see-u-ui #194)
> > - <Badge type="warning" text="Fixed" /> NoticeBar: clear vertical interval before restart, cleanup start/vertical timers on unmount, add MP-WEIXIN tests (see-u-ui #195)

> > - <Badge type="warning" text="Fixed" /> IndexList: clear nav throttle and bubble timers on unmount (see-u-ui #193)


> > - <Badge type="tip" text="Added" /> Add LicensePlate license plate cell input with new-energy 8-char mode and active cell highlight (see-u-ui #190)

> > - <Badge type="warning" text="Fixed" /> ImgCropper: cancel enter timer and move raf on close/unmount, abort async open after show flips false, add MP-WEIXIN tests (see-u-ui #192)

> > - <Badge type="warning" text="Fixed" /> VirtualList: clear scroll edge debounce timers on unmount, add MP-WEIXIN tests (see-u-ui #189)

> > - <Badge type="tip" text="Added" /> Add Agreement consent checkbox row with clickable links and shake hint when unchecked (see-u-ui #188)

> > - <Badge type="warning" text="Fixed" /> CountTo: sync live duration, endVal and startVal changes, and ignore animation frames and finish callbacks after unmount (see-u-ui #187)


> > - <Badge type="tip" text="Added" /> Add Logistics order tracking status card with status, latest trace, carrier and copy tracking number (see-u-ui #186)

> > - <Badge type="warning" text="Fixed" /> RollingText: clear start and finish timers on unmount or restart, and guard the finish callback (see-u-ui #185)

> > - <Badge type="tip" text="Added" /> Add Invoice order invoice card with personal/company title, tax number, default badge and missing-tax warning (see-u-ui #184)

> > - <Badge type="warning" text="Fixed" /> Transition: clear the animation timer before unmount and ignore finish callbacks after unmount (see-u-ui #183)

> > - <Badge type="tip" text="Added" /> Add PayButton bottom pay bar with amount, loading/disabled, and safe-area fixed layout (see-u-ui #182)

> > - <Badge type="warning" text="Fixed" /> ImagePreview: cancel enter/tap timers and move raf on close/unmount to prevent active-class bounce (see-u-ui #181)

> > - <Badge type="tip" text="Added" /> Add BankCard display with masked number, card type, and selected state (see-u-ui #180)

> > - <Badge type="warning" text="Fixed" /> Overlay: clear close timer on unmount, cancel pending hide when reopened mid-close, add MP-WEIXIN tests (see-u-ui #179)

> > - <Badge type="tip" text="Added" /> Add AmountInput with decimal NumberKeyboard, currency symbol, decimal places, and min/max (see-u-ui #177)

> > - <Badge type="warning" text="Fixed" /> Keyboard: allow open/close to interrupt animation timers, split long-press delete delay/interval handles, add dialog a11y and MP-WEIXIN tests (see-u-ui #178)

> > - <Badge type="warning" text="Fixed" /> Curtain: cancel enter timer on close/unmount to prevent show-class bounce, add MP-WEIXIN tests (see-u-ui #176)

> > - <Badge type="tip" text="Added" /> Add PasswordStrength meter with weak/medium/strong/very-strong levels (see-u-ui #175)

> > - <Badge type="warning" text="Fixed" /> Notify / Toast: cancel enter raf and setTimeout fallback on close/unmount, open on mount when show=true, add a11y and tests (see-u-ui #174)

> > - <Badge type="tip" text="Added" /> Add CheckButton single/multiple option chip group with max, block, and round layouts (see-u-ui #173)

> > - <Badge type="warning" text="Fixed" /> Button: null-safe MP touch points for ripple, skip ripple when disabled/loading, add MP-WEIXIN tests (see-u-ui #172)

> > - <Badge type="tip" text="Added" /> Add SendCode countdown send button with beforeSend gate and manual start/reset (see-u-ui #171)

> > - <Badge type="warning" text="Fixed" /> NumberBox: stop long-press repeats at bounds, clamp NaN values, add a11y and MP-WEIXIN tests (see-u-ui #170)

> > - <Badge type="tip" text="Added" /> Add NumberKeyboard bottom-sheet keyboard with number/decimal/idcard/custom modes and random layout (see-u-ui #169)

> > - <Badge type="warning" text="Fixed" /> Upload: settle H5 file-picker cancel, revoke blobs on clearFiles, clamp progress 0-100, add a11y and MP-WEIXIN tests (see-u-ui #168)


> > - <Badge type="tip" text="Added" /> Add AutoComplete input component with local filtering, async debounce, match highlight, and keyboard navigation (see-u-ui #167)

> > - <Badge type="warning" text="Fixed" /> Popover: stop MP-WEIXIN mask click bubbling, guard click-outside when closed, clamp oversized bounds, add a11y attributes and MP-WEIXIN tests (see-u-ui #166)

> > - <Badge type="warning" text="Fixed" /> Tooltip: cancel pending show timer on longpress release, clamp oversized bounds, add a11y attributes and MP-WEIXIN tests (see-u-ui #165)

> > - <Badge type="tip" text="Added" /> Add SlideVerify human verification slider component with touch/mouse drag, custom threshold & colors, duration callback, and reset (see-u-ui #164)

> > - <Badge type="warning" text="Fixed" /> Popup: cancel enter timer/rAF on close/unmount, guard scroll-lock per instance, and add MP-WEIXIN tests (see-u-ui #163)

> > - <Badge type="tip" text="Added" /> Add InputTag multi-tag input component with delimiter/Enter/blur creation, Backspace removal, deduplication, max limit, and suggestions (see-u-ui #162)

> > - <Badge type="tip" text="Improved" /> Perf: Area sync selection without deep-watching option labels (see-u-ui perf P25)

> > - <Badge type="tip" text="Improved" /> Perf: Barrage append list by ref/length instead of deep watch (see-u-ui perf P24)

> > - <Badge type="tip" text="Improved" /> Perf: Tour remasure only when layout-affecting step fields change (see-u-ui perf P23)

> > - <Badge type="tip" text="Improved" /> Perf: Anchor coalesce H5 scroll active picking per frame (see-u-ui perf P22)

> > - <Badge type="tip" text="Improved" /> Perf: Tabs coalesce scrollable-nav scrollLeft indicator corrections per frame (see-u-ui perf P21)

> > - <Badge type="tip" text="Improved" /> Perf: ImgCropper coalesce pinch/pan touchmove updates per frame (see-u-ui perf P20)

> > - <Badge type="tip" text="Improved" /> Perf: ImagePreview coalesce pinch/pan touchmove updates per frame (see-u-ui perf P19)

> > - <Badge type="tip" text="Improved" /> Perf: ColorPicker coalesce drag touchmove updates per frame (see-u-ui perf P18)

> > - <Badge type="tip" text="Improved" /> Perf: Slider coalesce drag touchmove updates per frame (see-u-ui perf P17)

> > - <Badge type="tip" text="Improved" /> Perf: FloatingPanel coalesce drag touchmove height updates per frame (see-u-ui perf P16)

> > - <Badge type="tip" text="Improved" /> Perf: FloatingBubble coalesce drag touchmove updates per frame (see-u-ui perf P15)

> > - <Badge type="tip" text="Improved" /> Perf: Tree optional `isVirtual` window; large expanded mount ~12.9x faster (see-u-ui perf P14)

> > - <Badge type="tip" text="Improved" /> Perf: IndexList optional `isVirtual` window; 26×50 mount ~9.5x faster (see-u-ui perf P13)

> > - <Badge type="warning" text="Fix" /> Select: drop boxSizing from virtual option styles to restore typecheck (see-u-ui P12b)

> > - <Badge type="tip" text="Improved" /> Perf: Select virtualizes flat options >50; open 200 ~9.5x faster (see-u-ui perf P12)

> > - <Badge type="tip" text="Improved" /> Perf: Picker windows large column options (>30); open 3×100 ~6.8x faster (see-u-ui perf P11)

> > - <Badge type="tip" text="Improved" /> Perf: omit empty locale modules from zh-CN/en aggregators; ~6.7x/~6.9x smaller vs P1 (see-u-ui perf P10)

> > - <Badge type="tip" text="Improved" /> Perf: move page-only locale keys into locale-demo; ~5.3x/~5.9x smaller vs P1 (see-u-ui perf P9)

> > - <Badge type="tip" text="Improved" /> Perf: strip *.demo.* keys from production locale (demo app uses locale-demo); locale ~3.2x raw / ~3.0x gzip smaller (see-u-ui perf P8)

> > - <Badge type="tip" text="Improved" /> Perf: drop unnecessary Calendar/Table deep watchers (see-u-ui perf P7)

> > - <Badge type="tip" text="Improved" /> Perf: Fab coalesce drag touchmove updates per frame (see-u-ui perf P6)

> > - <Badge type="tip" text="Improved" /> Perf: Drag / SwipeAction coalesce touchmove updates per frame (see-u-ui perf P5)

> > - <Badge type="tip" text="Improved" /> Perf: PullRefresh coalesce touchmove updates per frame (see-u-ui perf P4)

> > - <Badge type="tip" text="Improved" /> Table: auto row virtualization when height/maxHeight set for large data (see-u-ui perf P2)

> > - <Badge type="warning" text="Fix" /> Table: restore height-gated auto-virtual; no forced 400px without height (compat fix for P3) (see-u-ui)

> > - <Badge type="tip" text="New" /> Added Indicator: dots/line/number (see-u-ui round 129)

> > - <Badge type="tip" text="Improved" /> Added Footer / TimeSelect mini-program suites (see-u-ui round 128)

> > - <Badge type="tip" text="New" /> Added TimeSelect discrete slots: step/minTime/maxTime/popup (see-u-ui round 127)

> > - <Badge type="tip" text="New" /> Added Footer: links/copyright/extra/fixed (see-u-ui round 126)

> > - <Badge type="tip" text="Improved" /> Pagination interactive page-size options; CountDown format/ms demos; MP: Drawer/Descriptions/Affix/CheckList (see-u-ui round 125)

> > - <Badge type="tip" text="New" /> Added Drawer: left/right, title/footer, size, beforeClose (see-u-ui round 124)

> > - <Badge type="tip" text="Improved" /> Waterfall: shortest distribute / global click index / resetLoading (see-u-ui round 123)

> > - <Badge type="tip" text="Improved" /> Docs: expand EN pages for Popover/Tooltip/Alert/NoticeBar/Toast/Notify/Popup/Collapse/Copy; CityLocate demo mode toolbar (see-u-ui round 122)

> > - <Badge type="tip" text="Improved" /> MP suites: Popconfirm / Barcode (see-u-ui round 121)
> > - <Badge type="tip" text="Added" /> Added Barcode: Code128B / SVG / human-readable text (see-u-ui round 120)
> > - <Badge type="tip" text="Added" /> Added Popconfirm: lightweight bubble confirm / beforeClose / confirmType (see-u-ui round 119)
> > - <Badge type="tip" text="Added" /> Added Descriptions: multi-column / bordered / horizontal-vertical layout (see-u-ui round 118)
> > - <Badge type="tip" text="Improved" /> Unit suites: Image / Config (see-u-ui round 117)
> > - <Badge type="tip" text="Added" /> Added Affix: offsetTop / offsetBottom / container bounds / scroll-view sync (see-u-ui round 116)
> > - <Badge type="tip" text="Improved" /> Cell demo sections wrapped in CellGroup (see-u-ui round 115)
> > - <Badge type="tip" text="Added" /> Added CheckList: single/multi/max/inset (see-u-ui round 114)
> > - <Badge type="tip" text="Improved" /> MP suites: Tabs / Navbar / CellGroup (see-u-ui round 113)
> > - <Badge type="tip" text="Added" /> Added CellGroup: title / inset card / outer border (see-u-ui round 112)
> > - <Badge type="tip" text="Improved" /> MP suites: Anchor / Empty (see-u-ui round 111)
> > - <Badge type="warning" text="Fixed" /> Empty image prop now renders; wire 15 entry-missing components into public exports (see-u-ui round 110)
> > - <Badge type="tip" text="Improved" /> Empty / Link / Box demo pages enriched (see-u-ui round 110)
> > - <Badge type="tip" text="Improved" /> On-demand Tree-Shaking: split install, SeeYouUIResolver export, npm sideEffects (see-u-ui round 109)
> > - <Badge type="tip" text="Added" /> Anchor section navigation with scroll highlight (see-u-ui round 108)
> > - <Badge type="tip" text="Improved" /> MP suites: Statistic / Breadcrumb (see-u-ui round 107)
> > - <Badge type="tip" text="Added" /> Breadcrumb path trail: to/href/separator/collapse (see-u-ui round 106)
> > - <Badge type="tip" text="Added" /> Statistic metric display: title/prefix/suffix/precision/animate/trend (see-u-ui round 105)
> > - <Badge type="tip" text="Improved" /> MP suites: Lazyload / Filter / Drag / FixedNav (see-u-ui round 104)
> > - <Badge type="tip" text="Added" /> Added Filter multi-group panel (see-u-ui round 103)
> > - <Badge type="tip" text="Added" /> Added Lazyload viewport lazy-render wrapper (see-u-ui round 102)
> > - <Badge type="tip" text="Improved" /> Unit suites: Link / Text; Avatar stub & LoadMore/Album lint cleanup (see-u-ui round 101)
> > - <Badge type="tip" text="Improved" /> Unit suites: Input / Tag / Badge (see-u-ui round 100)
> > - <Badge type="tip" text="Added" /> Added Drag container with axis, boundary and attract (see-u-ui round 99)
> > - <Badge type="tip" text="Added" /> Added FixedNav edge navigation with overlay and slots (see-u-ui round 98)
> > - <Badge type="tip" text="Added" /> Added Price (see-u-ui round 97)
> > - <Badge type="tip" text="Improved" /> Tests: Picker / Upload / Form / DatetimePicker suites (see-u-ui round 96)
> > - <Badge type="tip" text="Fix" /> ImgCropper: MP export canvas in-viewport / buffer size / local path and rotate edges (see-u-ui round 95)
> > - <Badge type="warning" text="Fixed" /> Sticky: sync measure path restores MP onPageScroll suite (see-u-ui round 94)
> > - <Badge type="tip" text="Improved" /> Sticky: scroll-view binding (scrollTop / check) + container clamp (see-u-ui round 93)
> > - <Badge type="tip" text="Improved" /> Tests: Checkbox / Radio / Code / Keyboard suites (see-u-ui round 92)
> > - <Badge type="tip" text="Added" /> Added Marquee (see-u-ui round 91)
> > - <Badge type="tip" text="Added" /> Added ColorPicker (see-u-ui round 90)
> > - <Badge type="tip" text="Added" /> Added SafeArea (see-u-ui round 89)
> > - <Badge type="tip" text="Added" /> Added Qrcode (see-u-ui round 88)
> > - <Badge type="tip" text="Improved" /> Tests: NumberBox / Search / Textarea / Rate suites (see-u-ui round 87)
> > - <Badge type="tip" text="Added" /> Timeline (see-u-ui round 86)
> > - <Badge type="tip" text="Added" /> Result status page (see-u-ui round 85)
> > - <Badge type="tip" text="Added" /> ImgCropper image cropper (see-u-ui round 84)
> > - <Badge type="tip" text="Improved" /> Demo: add Divider to home layout list (see-u-ui round 83)
> > - <Badge type="tip" text="Added" /> SortButton (see-u-ui round 82)
> > - <Badge type="tip" text="Improved" /> Tests: Select / Switch / Slider unit suites (see-u-ui round 81)
> > - <Badge type="tip" text="Added" /> Curtain announcement overlay (see-u-ui round 80)
> > - <Badge type="tip" text="Improved" /> CountDown: timer a11y (ariaLabel / ariaLive) (see-u-ui round 79)

> > - <Badge type="tip" text="Improved" /> Theme: Select/Switch/Slider shadow tokens (see-u-ui round 78)

> > - <Badge type="tip" text="Added" /> Added Divider (see-u-ui round 77)

> > - <Badge type="tip" text="Improved" /> Theme: Fab/bottom-bar shadow tokens; Coupon·ScratchCard use card-shadow (see-u-ui round 76)

> > - <Badge type="tip" text="Improved" /> IndexList: a11y (region/navigation/aria-current) and stickyOffsetTop; nav positioned within component (see-u-ui round 75)

> > - <Badge type="tip" text="New" /> Album image grid with preview (see-u-ui round 74)

> > - <Badge type="tip" text="New" /> Transition enter/leave animations (see-u-ui round 73)

> > - <Badge type="tip" text="Enhance" /> theme: deeper dark shadows; FloatingBubble / FloatingPanel / Tour / Highlight use shadow & mark tokens (see-u-ui round 72)

> > - <Badge type="tip" text="New" /> LoadMore list footer status (see-u-ui round 71)

> > - <Badge type="tip" text="New" /> AvatarGroup stacked avatars (see-u-ui round 67)

> > - <Badge type="tip" text="New" /> Avatar component (see-u-ui round 66)

> > - <Badge type="tip" text="Enhance" /> demos: ProductCard linked with Sku; Sku quota/buy-only/hide-soldout (see-u-ui round 65)

> > - <Badge type="tip" text="Enhance" /> Tour / FloatingPanel dialog & slider a11y (see-u-ui round 64)

> > - <Badge type="tip" text="Enhance" /> demos: Fab / FloatingPanel / ContactCard linkage / AddressList linkage (see-u-ui round 63)

> > - <Badge type="tip" text="Enhance" /> tests: MP coverage for FloatingPanel / Tour (see-u-ui round 62)

> > - <Badge type="tip" text="Enhance" /> Tour: scroll-into-view, missing strategy, highlight slot (see-u-ui round 61)

> > - <Badge type="tip" text="New" /> Tour guided walkthrough (see-u-ui round 60)

> > - <Badge type="tip" text="New" /> FloatingPanel bottom draggable panel (see-u-ui round 59)

> > - <Badge type="tip" text="New" /> TextEllipsis text truncate with expand/collapse (see-u-ui round 58)

> > - <Badge type="tip" text="Enhance" /> tests: MP coverage for PullRefresh / Fab / ScratchCard (see-u-ui round 57)

> > - <Badge type="tip" text="Enhance" /> tests: MP coverage for Signature export + ShareSheet uni.share (see-u-ui round 56)

> > - <Badge type="tip" text="Enhance" /> CouponList: row radio a11y + tab aria-controls (see-u-ui round 55)

> > - <Badge type="tip" text="Enhance" /> CouponCell demo: popup + CouponList picker linkage (see-u-ui round 54)

> > - <Badge type="tip" text="Enhance" /> ai:gen: cross-platform doc/npm root resolution (see-u-ui round 53)

> > - <Badge type="tip" text="Enhance" /> Calendar: auto subtitle while waiting for range end (see-u-ui round 52)

> > - <Badge type="warning" text="Fixed" /> Signature: MP/App toDataURL via canvasToTempFilePath; add toTempFilePath (see-u-ui round 51)

> > - <Badge type="tip" text="Improved" /> ShareSheet: isNativeShare / share via Web Share API and uni.share (see-u-ui round 50)

> > - <Badge type="tip" text="Improved" /> Calendar: range start/end bottom labels and over-range toast (see-u-ui round 49)

> > - <Badge type="tip" text="New" /> Added CouponCell coupon entry cell (see-u-ui round 48)

> > - <Badge type="tip" text="New" /> New ContactEdit form (see-u-ui round 47)

> > - <Badge type="tip" text="New" /> New AddressEdit form (see-u-ui round 46)

> > - <Badge type="tip" text="Improved" /> Cascader: isClearable / separator / isCloseOnSelectLeaf / onClear (see-u-ui round 45)

> > - <Badge type="tip" text="New" /> Fab: draggable magnet snap (isDraggable / isMagnet / onDragEnd) (see-u-ui round 44)

> > - <Badge type="tip" text="New" /> Added Sku: spec tree, stock linkage, quantity, cart/buy (see-u-ui round 43)

> > - <Badge type="tip" text="New" /> ImagePreview: double-tap / pinch zoom, maxZoom/doubleTapZoom, onScale (see-u-ui round 42)

> > - <Badge type="tip" text="Improved" /> CircleProgress: fillColor / textColor / textSize / startPosition (see-u-ui round 41)

> > - <Badge type="warning" text="Fixed" /> ScratchCard: resolve coverColor/coverTextColor CSS vars at draw time on H5 (see-u-ui round 40)

> > - <Badge type="tip" text="New" /> Added ProductCard: thumb/title/tags/price (see-u-ui round 39)

> > - <Badge type="tip" text="New" /> Added TreeSelect: left nav + right options, single/multiple (see-u-ui round 38)

> > - <Badge type="tip" text="New" /> Added ImagePreview: fullscreen swipe preview with index and close button (see-u-ui round 37)

> > - <Badge type="tip" text="New" /> PasswordInput: thin SeeCode wrapper with mask defaults (see-u-ui round 36)

> > - <Badge type="tip" text="New" /> CouponList: available/disabled tabs and selection (see-u-ui round 35)

> > - <Badge type="tip" text="New" /> ContactList: select, default tag, edit and add (see-u-ui round 34)

> > - <Badge type="tip" text="New" /> ContactCard: add / edit states for order-page contacts (see-u-ui round 33)

> > - <Badge type="tip" text="Improved" /> More on-color text uses --see-dark-text (Coupon/Table/Steps/Tabbar/Tabs/Toast/Tag/Calendar, etc.) (see-u-ui round 32)

> > - <Badge type="tip" text="New" /> Added Barrage danmaku overlay (see-u-ui round 31)

> > - <Badge type="tip" text="New" /> Added RollingText flip animation (see-u-ui round 30)

> > - <Badge type="tip" text="New" /> Added Area region picker: areaList / tree options, 2/3 columns (see-u-ui round 29)

> > - <Badge type="tip" text="New" /> Added AddressList: selection, default tag, out-of-range group, edit/add (see-u-ui round 28)

> > - <Badge type="tip" text="New" /> Added GoodsAction: icon buttons (badge/dot) + primary actions, safe area and fixed bottom (see-u-ui round 27)

> > - <Badge type="tip" text="New" /> Added SubmitBar order bar: price, tip, submit button, safe area (see-u-ui round 26)

> > - <Badge type="tip" text="Improved" /> AI registry / web-types: separate props default field; @default supports spaces inside quotes (see-u-ui round 25)

> > - <Badge type="tip" text="Improved" /> Theme semantic aliases for dark mode; retoken Image/Badge/Fab hardcoded colors (see-u-ui round 25)

> > - <Badge type="tip" text="Improved" /> Cleared pages/tests vue-tsc errors; SwipeAction `primary` style; CI `typecheck:all` (see-u-ui round 24)

> > - <Badge type="tip" text="New" /> Added PullRefresh: custom texts/slots, damping, success state, v-model:refreshing / finish() (see-u-ui round 23)

> > - <Badge type="tip" text="New" /> Added Signature handwriting pad: pen color/width, clear and export (see-u-ui round 22)

> > - <Badge type="tip" text="New" /> Added ShareSheet share panel: grid channels, 1D/multi-row options, cancel (see-u-ui round 21)

> > - <Badge type="tip" text="New" /> Added Sidebar vertical navigation: badge/dot, disabled items, indicator, custom width/colors (see-u-ui round 20)

> > - <Badge type="tip" text="New" /> Added Fab floating action button: edge positions, theme/size/shape, icon+text, custom slot (see-u-ui round 19)

> > - <Badge type="tip" text="New" /> Accessibility: Tabbar / Rate / Steps / SwipeAction get role and common aria attrs (see-u-ui round 18)

> > - <Badge type="tip" text="New" /> Added CircleProgress ring progress: status colors, custom size/stroke, center slot (see-u-ui round 17)

> > - <Badge type="tip" text="New" /> Added Space spacing component: horizontal/vertical, size presets/custom, align, wrap, fill (see-u-ui round 16)

> > - <Badge type="tip" text="New" /> Accessibility: Tabs / TabPane / Modal buttons / Checkbox(Group) / Radio(Group) / Slider / Navbar / Form / FormItem get role and common aria attrs (see-u-ui#18)

> > - <Badge type="tip" text="Added" /> Accessibility basics: role/aria on Switch, Button, LoadingPage, NoNetwork, Empty, Overlay, Popup (see-u-ui#17)

> > - <Badge type="tip" text="Improved" /> test:mp coverage expanded: NoNetwork (uni network APIs / tap), LoadingPage isShowMessage, SkeletonGlobal rows (see-u-ui#16)

> > - <Badge type="warning" text="Fixed" /> AI registry / llms-full / web-types: multi-line JSDoc `@default` no longer overwrites prop descriptions (see-u-ui#15)

> > - <Badge type="tip" text="Improved" /> ESLint warnings cleared (Icon `size` default empty = inherit; unused demo/test symbols removed)

> > - <Badge type="warning" text="Fixed" /> Install/config docs used wrong easycom entry `index.vue`; corrected to `see-$1.vue` (matches demo pages.json)
> > - <Badge type="tip" text="Improved" /> Library README adds a quickstart: install, register, theme, easycom, and a minimal example (see-u-ui#13)

> > - <Badge type="warning" text="Fixed" /> SkeletonGlobal `rows` previously had no effect; default slot now renders N card skeletons (custom slot still overrides)

> > - <Badge type="warning" text="Fixed" /> NoNetwork retry button now binds `@tap` (keeps `@click`); same gesture will not emit `onRetry` twice
> > - <Badge type="tip" text="Added" /> LoadingPage adds `isShowMessage` (default `true`) to hide loading message text

> > - <Badge type="warning" text="Fixed" /> Cross-platform: unify SelectorQuery scoping with createScopedSelectorQuery; Button / Tabs / IndexList / Sticky / Tooltip / Popover / Slider / ScratchCard always use .in(proxy) so mini-program node lookup and multi-instance isolation stay correct

> > - <Badge type="tip" text="Added" /> Tooling: new `pnpm typecheck` (vue-tsc for `uni_modules/see-u-ui` only), wired into GitHub Actions CI
> > - <Badge type="warning" text="Fixed" /> Types: Select `DisplayOption.isGroup`, Tree `searchPlaceholder`, Upload ChooseVideo/tempFiles, useSkeletonGlobal return types, Cascader/Picker dynamic children, Table tree row typing, and related vue-tsc errors
> > - <Badge type="info" text="Modified" /> Types: all `See*Emits` converted to Vue 3.3 tuple style (TypeScript consumers of emit types only; runtime unchanged)

> > - <Badge type="warning" text="Fixed" /> Cross-platform crash: Sticky called the non-existent `uni.onPageScroll` / `uni.offPageScroll` on mini-program / App; it now uses the `onPageScroll` page lifecycle from `@dcloudio/uni-app`, and its SelectorQuery is scoped with `.in(component)` so nodes are found on mini-programs and multiple Sticky instances no longer interfere
> > - <Badge type="warning" text="Fixed" /> Cross-platform crash: Sticky, Toast, Notify and useScrollSpy called `requestAnimationFrame` directly, which does not exist in the mini-program / App logic layer; added cross-platform `raf` / `cancelRaf` helpers (fall back to a 16ms setTimeout)
> > - <Badge type="warning" text="Fixed" /> Table text sorting now uses Chinese (pinyin) collation with numeric awareness ("item2" < "item10")
> > - <Badge type="warning" text="Fixed" /> ScrollList root node was missing the `see-scroll-list` class so root styles never applied; implemented the documented but ignored `isAnimated` and `loadMoreThreshold` props
> > - <Badge type="warning" text="Fixed" /> Docs defaults now match the implementation: LoadingIcon `size` is `100rpx`, Overlay `background` is `var(--see-overlay-bg)`
> > - <Badge type="warning" text="Fixed" /> Cross-platform crash: useLockScroll / resetLockScroll accessed `document` on mini-program / App; DOM is now only touched on H5 (other platforms just keep the lock count). ScratchCard's pageX fallback used `window?.`, which still throws for an undeclared identifier; it now checks with typeof
> > - <Badge type="warning" text="Fixed" /> SkeletonGlobal `bgColor` / `highlightColor` were ignored; they now override the skeleton colors when set and fall back to theme variables (dark-mode aware) otherwise. Documented defaults corrected
> > - <Badge type="tip" text="Added" /> Tooling: GitHub Actions CI (lint / format / unit tests), fixed `pnpm install --frozen-lockfile` and ESLint errors; the unit test suite went from 44 failures to fully passing

## 1.3.3 **_[`2026-07-18`](https://www.npmjs.com/package/see-u-ui/v/1.3.3)_**

> [`commit: 362cb04`](https://github.com/seeyouui/see-u-ui-doc/commit/362cb042c689dae0cabda2a0135670ed1cd6b317)
>
> > - <Badge type="warning" text="Fixed" /> Fixed incorrect navigation links for Badge component in both Chinese and English sidebars
> > - <Badge type="tip" text="Added" /> Completed Icon component documentation in both Chinese and English, replacing the original TODO placeholder
> > - <Badge type="tip" text="Added" /> Added complete Badge component documentation in both Chinese and English
> > - <Badge type="tip" text="Added" /> Added component library documentation file llms.txt

## 1.3.2 **_[`2026-07-13`](https://www.npmjs.com/package/see-u-ui/v/1.3.2)_**

> > - <Badge type="warning" text="Fixed" /> **Security · Three XSS attack surfaces**
> >   - <Badge type="warning" text="Fixed" /> Parse: H5 `v-html` now runs through the tag/attribute allowlist and `isSafeUrl` protocol check, so `allowedTags` / `allowedAttrs` take effect on H5 and dangerous protocols like `javascript:` / `data:text/html` are blocked
> >   - <Badge type="warning" text="Fixed" /> useHtmlParser: relaxed the separator matching in the `on*` event-attribute filter to block `/`-delimited bypasses such as `<img/onerror=...>`
> >   - <Badge type="warning" text="Fixed" /> Markdown: the `highlight` callback output is now sanitized before being embedded, preventing highlight-callback injection
> > - <Badge type="warning" text="Fixed" /> **Cross-platform crashes · missing conditional compilation**
> >   - <Badge type="warning" text="Fixed" /> Popup: guarded `document` access in the scroll lock and fell back to nextTick instead of `requestAnimationFrame` on non-H5, so opening a popup on Mini Program / App no longer throws ReferenceError
> >   - <Badge type="warning" text="Fixed" /> IndexList: replaced `requestAnimationFrame` with setTimeout throttling in the index nav, no longer crashing on touch on non-H5
> >   - <Badge type="warning" text="Fixed" /> Modal: imperative calls are now reactively driven so the close animation plays correctly
> >   - <Badge type="warning" text="Fixed" /> useGesture: added H5 runtime guards and touches null-safety
> > - <Badge type="warning" text="Fixed" /> **Broken v-model / controlled state**
> >   - <Badge type="warning" text="Fixed" /> Cascader: added a modelValue watcher and first-paint echo; intermediate-level clicks no longer overwrite the external value and cancel restores correctly
> >   - <Badge type="warning" text="Fixed" /> Tree: wired up v-model (modelValue init + update write-back) and auto-expands ancestors of matches during search so hits inside collapsed subtrees become visible
> >   - <Badge type="warning" text="Fixed" /> CityLocate: completed the `update:modelValue` loop for controlled set/echo
> > - <Badge type="warning" text="Fixed" /> **Form validation system**
> >   - <Badge type="warning" text="Fixed" /> useForm: full-form validation no longer mislabels rule-less fields as success (green)
> >   - <Badge type="warning" text="Fixed" /> FormItem: wired up change / blur auto-validation so "validate on input" actually works
> >   - <Badge type="warning" text="Fixed" /> CheckboxGroup / RadioGroup: corrected the `formContext.props` read path so form-level disabled / readonly / size propagate correctly
> > - <Badge type="warning" text="Fixed" /> **Other component defects**
> >   - <Badge type="warning" text="Fixed" /> Input: `number` / `digit` types now allow continuous decimal entry (no longer swallowing the decimal point)
> >   - <Badge type="warning" text="Fixed" /> Navbar `isShowLeft` / `isShowRight` visibility now works; Tabbar fixed placeholder includes the bottom safe area and a safe-area value of `0` is no longer forced to 20px
> >   - <Badge type="warning" text="Fixed" /> Sticky: added a placeholder element to fix the "stuck sticky" that couldn't unstick and the layout jump; Tabs scrollable-mode indicator now subtracts the horizontal scroll offset
> >   - <Badge type="warning" text="Fixed" /> NoticeBar: the default icon is no longer rendered as the literal text "volume"
> >   - <Badge type="warning" text="Fixed" /> Toast / Notify: fixed singleton state bleeding across instances; imperative calls no longer fire on every mounted instance
> >   - <Badge type="warning" text="Fixed" /> Button: `onTap` now actually fires, the ripple queue memory leak is cleaned up, and H5 click coordinates are handled
> >   - <Badge type="warning" text="Fixed" /> Config: global event listeners now register / unregister in pairs, eliminating the hide / show re-entry leak
> >   - <Badge type="warning" text="Fixed" /> Upload: introduced an internal state copy keyed by file id, fixing status / progress / url loss caused by relying on prop write-back
> >   - <Badge type="warning" text="Fixed" /> Image: resets loading state and remounts on `src` change; `reload()` now truly triggers a reload
> >   - <Badge type="warning" text="Fixed" /> Waterfall: load-more no longer fires only once and supports continuous pull-to-load

## 1.3.1 **_[`2026-06-11`](https://www.npmjs.com/package/see-u-ui/v/1.3.1)_**

> > - <Badge type="tip" text="Added" /> **Content Parsing Component System** — 2 content parsing components fully implemented
> >   - <Badge type="tip" text="Added" /> Parse (cross-platform HTML rich text parser & renderer with built-in XSS sanitization / image preview / link interception / tagStyle injection; uses v-html on H5 for high fidelity, rich-text + parsed nodes on App / Mini Programs)
> >   - <Badge type="tip" text="Added" /> Markdown (zero-dependency GFM-subset Markdown parser: headings / emphasis / links / images / code blocks / lists / task lists / blockquotes / horizontal rules / tables / autolinks / backslash escapes; delegates rendering to SeeParse, reusing its XSS filtering, image preview, and link interception capabilities)
> > - <Badge type="tip" text="Added" /> **Content Parsing Infrastructure**
> >   - <Badge type="tip" text="Added" /> useHtmlParser Hook — HTML parsing utilities (exports 4 pure functions: parseHtml / stripHtml / sanitizeHtml / extractImgSrc; supports HTML entity decoding / tag whitelist / dangerous tag & protocol stripping / tagStyle injection)
> >   - <Badge type="tip" text="Added" /> useMarkdownParser Hook — Markdown parsing utilities (exports 3 pure functions: markdownToHtml / stripMarkdown / extractMarkdownImages; supports GFM toggle / highlight callback / custom options)
> > - <Badge type="info" text="Modified" /> **useField** Hook optimized import structure for better modular reuse
> > - <Badge type="tip" text="Added" /> **index.ts** registered SeeParse and SeeMarkdown components; added type exports: `SeeParseProps`, `SeeParseEmits`, `SeeParseNode`, `SeeMarkdownProps`, `SeeMarkdownEmits`, `MarkdownParserOptions`, etc.

## 1.3.0 **_[`2026-06-11`](https://www.npmjs.com/package/see-u-ui/v/1.3.0)_**

> > - <Badge type="tip" text="Added" /> **Navigation Component System** — 13 navigation components fully implemented
> >   - <Badge type="tip" text="Added" /> Navbar (supports fixed positioning / search bar embedding / frosted glass effect / safe area insets)
> >   - <Badge type="tip" text="Added" /> NavbarMini (lightweight sub-page navigation, default height 64rpx)
> >   - <Badge type="tip" text="Added" /> Tabbar (supports v-model / center raised button / badge system / route mode)
> >   - <Badge type="tip" text="Added" /> BackTop (supports scroll spy / custom container / smooth scroll-to-top animation)
> >   - <Badge type="tip" text="Added" /> Tabs (supports 3 styles / swipe switching / lazy loading / KeepAlive cache / dynamic add & remove)
> >   - <Badge type="tip" text="Added" /> Subsection (lightweight toggle control, supports default / button / pill styles)
> >   - <Badge type="tip" text="Added" /> Dropdown (supports single / multiple / cascade / date filter / custom panel)
> >   - <Badge type="tip" text="Added" /> Pagination (supports button / simple / number modes)
> >   - <Badge type="tip" text="Added" /> Steps (supports horizontal / vertical direction / 4 statuses / dot style)
> >   - <Badge type="tip" text="Added" /> IndexList (supports A-Z indexing / pinyin search / right-side nav bar)
> >   - <Badge type="tip" text="Added" /> Tree (supports cascade selection / indeterminate state / search filtering / 10000-node virtual scroll)
> >   - <Badge type="tip" text="Added" /> CityLocate (supports GPS positioning / pinyin search / 150+ cities data / recent history cache)
> >   - <Badge type="tip" text="Added" /> Empty (supports 5 built-in types / custom image and action button)
> > - <Badge type="tip" text="Added" /> **Navigation Infrastructure**
> >   - <Badge type="tip" text="Added" /> useRoute Hook — Cross-platform route unification (navigateTo / redirectTo / switchTab / reLaunch / navigateBack)
> >   - <Badge type="tip" text="Added" /> useSafeArea Hook — Safe area insets (top / bottom / left / right + statusBarHeight)
> >   - <Badge type="tip" text="Added" /> useScrollSpy Hook — Scroll position monitoring (rAF throttling / direction detection / custom container)
> >   - <Badge type="tip" text="Added" /> useTree Hook — Tree data management (flattening / cascade algorithm / search filtering)
> > - <Badge type="tip" text="Added" /> **theme.scss** added 55+ navigation component CSS variables with Light / Dark mode support
> > - <Badge type="tip" text="Added" /> All navigation components support Light / Dark theme switching
> > - <Badge type="tip" text="Added" /> All navigation components support H5 / Mini Program / App cross-platform compatibility
> > - <Badge type="tip" text="Added" /> **index.ts** registered 16 navigation components + 4 navigation Hooks with full type exports

## 1.2.0 **_[`2026-06-10`](https://www.npmjs.com/package/see-u-ui/v/1.2.0)_**

> > - <Badge type="tip" text="Added" /> **Data Component System** — 6 data components fully implemented
> >   - <Badge type="tip" text="Added" /> CountDown (supports precise wall-clock calibration / millisecond precision / custom format / server time sync)
> >   - <Badge type="tip" text="Added" /> CountTo (supports easing functions / thousand separator / prefix & suffix / dynamic target update)
> >   - <Badge type="tip" text="Added" /> LineProgress (supports status colors / gradient / striped animation / text inside / custom formatter)
> >   - <Badge type="tip" text="Added" /> List (supports loading / empty / error / finished states / grouping / horizontal scroll / load more)
> >   - <Badge type="tip" text="Added" /> Table (supports column config / sorting / row selection / expandable rows / tree data / pagination / sticky header / fixed columns / virtual scrolling)
> >   - <Badge type="tip" text="Added" /> VirtualList (supports fixed height / dynamic height / horizontal scroll / buffer / scroll to position)
> > - <Badge type="tip" text="Added" /> **Data Component Infrastructure**
> >   - <Badge type="tip" text="Added" /> useCountdown Hook — Countdown management (precise wall-clock calibration / pause & resume / reset)
> >   - <Badge type="tip" text="Added" /> useCountTo Hook — Number scrolling management (easing animation / pause & resume / dynamic update)
> >   - <Badge type="tip" text="Added" /> useVirtualWindow Hook — Virtual scroll window management (visible area calculation / dynamic height support)
> > - <Badge type="tip" text="Added" /> All data components support Light / Dark theme switching
> > - <Badge type="tip" text="Added" /> All data components support H5 / Mini Program / App cross-platform compatibility
> > - <Badge type="tip" text="Added" /> **index.ts** added type exports: `CountdownTimeData`, `SeeTableColumn`, `SeeTablePagination`, etc.

## 1.1.0 **_[`2026-06-05`](https://www.npmjs.com/package/see-u-ui/v/1.1.0)_**

> > - <Badge type="tip" text="Added" /> **Form Component System** — 17 form components fully implemented
> >   - <Badge type="tip" text="Added" /> Form (supports validate / reset / clearValidate / scrollToField)
> >   - <Badge type="tip" text="Added" /> FormItem (supports label / validation status / error message display)
> >   - <Badge type="tip" text="Added" /> Input (supports clearable / password / formatter / prefix / suffix / count)
> >   - <Badge type="tip" text="Added" /> Textarea (supports autoHeight / wordLimit / clearable)
> >   - <Badge type="tip" text="Added" /> Checkbox (supports Group / indeterminate / min / max limits)
> >   - <Badge type="tip" text="Added" /> Radio (supports Group / inline layout / border mode)
> >   - <Badge type="tip" text="Added" /> Switch (supports custom value / color / text description)
> >   - <Badge type="tip" text="Added" /> Rate (supports half-star / custom icon / clearable)
> >   - <Badge type="tip" text="Added" /> Slider (supports range / vertical mode / step marks)
> >   - <Badge type="tip" text="Added" /> NumberBox (supports step / decimal length / long-press continuous)
> >   - <Badge type="tip" text="Added" /> Search (supports round/square shape / action button / custom slots)
> >   - <Badge type="tip" text="Added" /> Select (supports single/multiple / filter / remote search / grouping)
> >   - <Badge type="tip" text="Added" /> Picker (supports single / multiple / cascade columns)
> >   - <Badge type="tip" text="Added" /> Cascader (supports infinite levels / lazy loading)
> >   - <Badge type="tip" text="Added" /> DatetimePicker (supports date / time / datetime / year-month / month-day)
> >   - <Badge type="tip" text="Added" /> Upload (supports image / video / file / multiple / compress / custom upload)
> >   - <Badge type="tip" text="Added" /> Code (supports auto-focus / paste / mask / cursor animation)
> >   - <Badge type="tip" text="Added" /> Keyboard (supports number / idcard / full / random security keyboard)
> > - <Badge type="tip" text="Added" /> **Form Infrastructure**
> >   - <Badge type="tip" text="Added" /> useForm Hook — Form management (validate / reset / clear / get/set values)
> >   - <Badge type="tip" text="Added" /> useField Hook — Field management (validation state / lifecycle / Form binding)
> >   - <Badge type="tip" text="Added" /> Validation engine (supports sync / async validation, built-in rules, custom validators)
> > - <Badge type="tip" text="Added" /> All form components support Light / Dark theme switching
> > - <Badge type="tip" text="Added" /> All form components support H5 / Mini Program / App cross-platform compatibility
> > - <Badge type="info" text="Modified" /> **Button** `size` prop default changed from `'normal'` to `'default'`
> > - <Badge type="info" text="Modified" /> **Tag** `disabled` prop renamed to `isDisabled` for naming consistency
> > - <Badge type="tip" text="Added" /> **Radio** supports standalone `v-model` usage without RadioGroup wrapper
> > - <Badge type="tip" text="Added" /> **Textarea** integrated with `useField`, supports form validation binding, exposes `validateStatus` / `validateMessage`
> > - <Badge type="info" text="Modified" /> **Form** consolidated multiple watches into one for better reactive performance
> > - <Badge type="info" text="Modified" /> **Picker** selected item now centered in viewport, improved wheel interaction
> > - <Badge type="info" text="Modified" /> **Cascader** panel now supports safe area insets, `options` watcher changed to `deep: false` for performance
> > - <Badge type="info" text="Modified" /> **Slider** vertical mode uses CSS variables for positioning, improved rendering stability
> > - <Badge type="info" text="Modified" /> **NumberBox** long-press repeat uses recursive `setTimeout` with acceleration, fixed H5 mouse event leak
> > - <Badge type="info" text="Modified" /> **Upload** added `accept` file type validation, fixed Object URL memory leak, H5 removes `chooseMedia` fallback
> > - <Badge type="info" text="Modified" /> **Keyboard** random digit layout cached on open, avoids layout changes during input
> > - <Badge type="info" text="Modified" /> **Link** added URL protocol whitelist validation, blocks unsafe protocol navigation
> > - <Badge type="info" text="Modified" /> **Rate** half-star rendering uses `background-clip: text` for better cross-platform compatibility
> > - <Badge type="info" text="Modified" /> **DatetimePicker** item height dynamically computed based on `size`, wrapped in div to fix structure
> > - <Badge type="info" text="Modified" /> **Code** focus logic improved, mini-program uses `needFocus` toggle for re-focusing
> > - <Badge type="info" text="Modified" /> **theme.scss** added `--see-bg-dark-color`, `--see-surface-color` theme variables
> > - <Badge type="info" text="Modified" /> All form components `inject` unified with `InjectionKey` for type safety
> > - <Badge type="tip" text="Added" /> **index.ts** added type exports: `FormRule`, `FormInstance`, `SelectOption`, `CascaderOption`, etc.

## 1.0.014 **_[`2025-12-15`](https://www.npmjs.com/package/see-u-ui/v/1.0.14)_**

> [`commit: 6524585`](https://github.com/seeyouui/see-u-ui/commit/6524585c4e974472c4a2dd60d2f7b5fd529f9528)
>
> > - <Badge type="warning" text="Fixed" /> BUG where the typewriter counting method in the Text component had an incorrect type
>
> [`commit: 3cc3700`](https://github.com/seeyouui/see-u-ui/commit/3cc370020f6ec4e6e7f9a3d241f121568e6a205a)
>
> > - <Badge type="tip" text="Added" /> Typewriter effect for Text component
> > - <Badge type="tip" text="Added" /> Typewriter effect Hook
> > - <Badge type="tip" text="Added" /> Number scrolling Hook
>
> [`commit: 4300ee3`](https://github.com/seeyouui/see-u-ui/commit/4300ee31539e926fbda4fbfd747237d908eff3c2)
>
> > - <Badge type="tip" text="Added" /> Number scrolling for Text component

## 1.0.013 **_[`2025-12-13`](https://www.npmjs.com/package/see-u-ui/v/1.0.13)_**

> [`commit: da12e81`](https://github.com/seeyouui/see-u-ui/commit/da12e81003f0cfa894562289e0583a5f466f22e1)
>
> > - <Badge type="tip" text="Added" /> Icon component examples
> > - <Badge type="tip" text="Added" /> Icon component

> [`commit: eaaf85a`](https://github.com/seeyouui/see-u-ui/commit/eaaf85a728521fbea2f6db18e9d7b43dd5d36867)
>
> > - <Badge type="tip" text="Added" /> `size` property in Link component Props
> > - <Badge type="tip" text="Added" /> `size` property in Text component Props

> [`commit: a5ec9bd`](https://github.com/seeyouui/see-u-ui/commit/a5ec9bd1448af0dcae809d997ae1a7004697dca1)
>
> > - <Badge type="info" text="Modified" /> JsDoc in some components
> > - <Badge type="info" text="Modified" /> README.md in Dcloud

## 1.0.012

- Test GitHub Action to automatically pull the latest npm package

## 1.0.011

- Test GitHub Action to automatically pull the latest npm package

## 1.0.010 **_[`2025-12-07`](https://www.npmjs.com/package/see-u-ui/v/1.0.10)_**

> [`commit: 7320e8c`](https://github.com/seeyouui/see-u-ui/commit/7320e8cc6537097b976a71cd46db6722b8fee31d)
>
> > - <Badge type="info" text="Modified" /> Component locations to adapt to Dcloud plugin market

## 1.0.009 **_[`2025-12-06`](https://www.npmjs.com/package/see-u-ui/v/1.0.9)_**

> [`commit: 95acfdc`](https://github.com/seeyouui/see-u-ui/commit/95acfdc24af2e03e29fd29afa3ba3f93ce5dc25a)
>
> > - <Badge type="info" text="Modified" /> Component naming from camelCase to kebab-case

## 1.0.009-alpha1 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.9-alpha1)_**

> [`commit: a3c8efd`](https://github.com/seeyouui/see-u-ui/commit/a3c8efd5b98aa853ccb2cc969e499900d2e17180)
>
> > - <Badge type="tip" text="Added" /> Export for CurrencyOptions and DateFormatOptions

## 1.0.008 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.8)_**

> [`commit: d793988`](https://github.com/seeyouui/see-u-ui/commit/d793988af3d8b39fbb913e4b40f8edb1f9fee40b)
>
> > - <Badge type="info" text="Modified" /> Component comment locations

## 1.0.008-alpha7 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.8-alpha7)_**

> [`commit: 84b01af`](https://github.com/seeyouui/see-u-ui/commit/84b01af7c5bbd5775bf3c9b448846156a9a4dc3f)
>
> > - <Badge type="tip" text="Added" /> Component `name`

## 1.0.008-alpha6 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.8-alpha6)_**

> [`commit: 1db701d`](https://github.com/GmhLovEDM/SeeYouUINpm/commit/1db701d5f90685a430454663c8a153d9afb4266f)
>
> > - <Badge type="tip" text="Added" /> Build path

## 1.0.008-alpha5 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.8-alpha5)_**

> [`commit: f8fe7a7`](https://github.com/GmhLovEDM/SeeYouUINpm/commit/f8fe7a7734f21d8cd90fbd54ae2a009582ac2f94)
>
> > - <Badge type="tip" text="Added" /> Use vite for building

## 1.0.008-alpha4 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.8-alpha4)_**

> [`commit: d0efd67`](https://github.com/GmhLovEDM/SeeYouUINpm/commit/d0efd670ff18c1c93d5fa3a8f67c614466d63ffa)
>
> > - <Badge type="info" text="Modified" /> Build configuration

## 1.0.008-alpha3 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.8-alpha3)_**

> [`commit: 34c1a55`](https://github.com/GmhLovEDM/SeeYouUINpm/commit/34c1a55d899b14efa5f67b928cf2e56fa120c5c9)
>
> > - <Badge type="info" text="Modified" /> Build configuration

## 1.0.008-alpha2 **_[`2025-12-05`](https://www.npmjs.com/package/see-u-ui/v/1.0.8-alpha2)_**

> [`commit: 45c35b4`](https://github.com/seeyouui/see-u-ui/commit/45c35b441b465828e74e98553f0b40d613943f36)
>
> > - <Badge type="info" text="Modified" /> `text` type in SeeLink
> > - <Badge type="warning" text="Fixed" /> BUG where `unref` type caused an error in `useCurrencyFormat`

## 1.0.008-alpha1 **_[`2025-12-04`](https://www.npmjs.com/package/see-u-ui/v/1.0.8-alpha1)_**

> [`commit: 58294e3`](https://github.com/seeyouui/see-u-ui/commit/58294e3ddbf411deb3903e251231c0416ee920cc)
>
> > - <Badge type="tip" text="Added" /> Date Formatting Hook
> > - <Badge type="tip" text="Added" /> Time from now Hook
> > - <Badge type="tip" text="Added" /> Currency Formatting Hook

> [`commit: c24964f`](https://github.com/seeyouui/see-u-ui/commit/c24964fb36d7540a4b2402ae43ecef362d3e5496)
>
> > - <Badge type="tip" text="Added" /> New SeeText component
> > - <Badge type="danger" text="Removed" /> Useless documentation examples for SeeButton

> [`commit: dd7e18f`](https://github.com/seeyouui/see-u-ui/commit/dd7e18f22ae23fa0cefd5d1014285d185154b0a5)
>
> > - <Badge type="tip" text="Added" /> .gitignore file

> [`commit: 8101299`](https://github.com/seeyouui/see-u-ui/commit/8101299dd35455fa3e91b112f8d8080def80dacf)
>
> > - <Badge type="tip" text="Added" /> SeeLink component preview page
> > - <Badge type="tip" text="Added" /> SeeLink component

> [`commit: 854d920`](https://github.com/seeyouui/see-u-ui/commit/854d9209ad9504574ec9220b7173145641f0d624)
>
> > - <Badge type="warning" text="Fixed" /> BUG where the SeeButton preview page had excessive spacing on APP side

## 1.0.007 **_[`2025-12-02`](https://www.npmjs.com/package/see-u-ui/v/1.0.7)_**

- <Badge type="info" text="Modified" /> theme.scss theme file
- <Badge type="tip" text="Improve" /> Avatar / AvatarGroup / Tour: foreground uses --see-dark-text; AvatarGroup adds overflowTextColor
- <Badge type="tip" text="New" /> Added Highlight: multi-keyword text highlighting with case sensitivity and auto-escape
- <Badge type="tip" text="New" /> Added FloatingBubble: draggable bubble with axis limits, magnetic snap, controlled offset

## 1.0.006 **_[`2025-12-01`](https://www.npmjs.com/package/see-u-ui/v/1.0.6)_**

- <Badge type="info" text="Modified" /> SeeButton import structure
- <Badge type="tip" text="Added" /> Type file declaration.d.ts

## 1.0.005-alpha **_[`2025-12-01`](https://www.npmjs.com/package/see-u-ui/v/1.0.5)_**

- <Badge type="info" text="Modified" /> Rolled back to **_[`1.0.3`](https://www.npmjs.com/package/see-u-ui/v/1.0.3)_**

## 1.0.004-alpha **_[`2025-12-01`](https://www.npmjs.com/package/see-u-ui/v/1.0.4)_**

- <Badge type="warning" text="Fixed" /> Bug where Typescript was invalid
- <Badge type="tip" text="Added" /> Vite build

## 1.0.003-alpha **_[`2025-12-01`](https://www.npmjs.com/package/see-u-ui/v/1.0.3)_**

- <Badge type="tip" text="Added" /> Typescript support
- <Badge type="tip" text="Added" /> theme.scss

## 1.0.002 **_[`2025-11-30`](https://www.npmjs.com/package/see-u-ui/v/1.0.2)_**

- <Badge type="tip" text="Added" /> Button component

## 1.0.001 **_[`2025-11-27`](https://www.npmjs.com/package/see-u-ui/v/1.0.1)_**

- Project started
