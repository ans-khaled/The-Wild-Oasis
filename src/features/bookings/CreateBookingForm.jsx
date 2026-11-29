import { useForm } from "react-hook-form";
import styled from "styled-components";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import Textarea from "../../ui/Textarea";
import FormRow from "../../ui/FormRow";
import Spinner from "../../ui/Spinner";

import { useCreateBooking } from "./useCreateBooking";
import useGuests from "../guests/useGuests";
import useCabins from "../cabins/useCabins";

const StyledSelect = styled.select`
  font-size: 1.4rem;
  padding: 0.8rem 1.2rem;
  border: 1px solid var(--color-grey-300);
  border-radius: var(--border-radius-sm);
  background-color: var(--color-grey-0);
  font-weight: 500;
  box-shadow: var(--shadow-sm);
  width: 100%;
`;

function CreateBookingForm({ onCloseModal }) {
  const { register, handleSubmit, reset, watch, formState } = useForm();

  const { errors } = formState;

  const { isCreating, createBooking } = useCreateBooking();

  const { guests, isLoading: isLoadingGuests } = useGuests();
  const { cabins, isLoading: isLoadingCabins } = useCabins();

  const isLoading = isLoadingGuests || isLoadingCabins;

  const isWorking = isCreating || isLoading;

  const selectedCabinId = watch("cabinId");

  const selectedCabin = cabins?.find(
    (cabin) => String(cabin.id) === selectedCabinId,
  );

  function onSubmit(data) {
    createBooking(
      {
        ...data,
        numGuests: Number(data.numGuests),
      },
      {
        onSuccess: () => {
          onCloseModal?.();
          reset();
        },
      },
    );
  }

  if (isLoading) return <Spinner />;

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Guest" error={errors?.guestId?.message}>
        <StyledSelect
          id="guestId"
          disabled={isWorking}
          {...register("guestId", {
            required: "Please select a guest",
          })}
        >
          <option value="">Select a guest</option>

          {guests?.map((guest) => (
            <option key={guest.id} value={guest.id}>
              {guest.fullName}
            </option>
          ))}
        </StyledSelect>
      </FormRow>

      <FormRow label="Cabin" error={errors?.cabinId?.message}>
        <StyledSelect
          id="cabinId"
          disabled={isWorking}
          {...register("cabinId", {
            required: "Please select a cabin",
          })}
        >
          <option value="">Select a cabin</option>

          {cabins?.map((cabin) => (
            <option key={cabin.id} value={cabin.id}>
              {cabin.name}
            </option>
          ))}
        </StyledSelect>
      </FormRow>

      <FormRow label="Start date" error={errors?.startDate?.message}>
        <Input
          type="date"
          id="startDate"
          disabled={isWorking}
          {...register("startDate", {
            required: "This field is required",
          })}
        />
      </FormRow>

      <FormRow label="End date" error={errors?.endDate?.message}>
        <Input
          type="date"
          id="endDate"
          disabled={isWorking}
          {...register("endDate", {
            required: "This field is required",
            validate: (value) =>
              value > watch("startDate") || "End date must be after start date",
          })}
        />
      </FormRow>

      <FormRow label="Number of guests" error={errors?.numGuests?.message}>
        <Input
          type="number"
          id="numGuests"
          disabled={isWorking}
          {...register("numGuests", {
            required: "This field is required",
            valueAsNumber: true,
            min: {
              value: 1,
              message: "At least one guest is required",
            },
            validate: (value) =>
              !selectedCabin ||
              value <= selectedCabin.maxCapacity ||
              `Maximum capacity is ${selectedCabin.maxCapacity} guests`,
          })}
        />
      </FormRow>

      <FormRow label="Observations">
        <Textarea
          id="observations"
          disabled={isWorking}
          {...register("observations")}
        />
      </FormRow>

      <FormRow>
        <Button
          variation="secondary"
          type="reset"
          onClick={() => {
            reset();
            onCloseModal?.();
          }}
        >
          Cancel
        </Button>

        <Button disabled={isWorking}>Create booking</Button>
      </FormRow>
    </Form>
  );
}

export default CreateBookingForm;
