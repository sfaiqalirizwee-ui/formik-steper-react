import React, { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
} from "@mui/material";
import { Formik, Form } from "formik";
import * as Yup from "yup";

const steps = [
  "Personal Information",
  "Contact Information",
  "Address Information",
  "Account Security",
];

const initialValues = {
  firstName: "",
  lastName: "",
  username: "",
  dateOfBirth: "",

  email: "",
  phoneNumber: "",
  alternatePhone: "",

  country: "",
  state: "",
  city: "",
  postalCode: "",
  streetAddress: "",
  apartmentSuite: "",

  password: "",
  confirmPassword: "",
  acceptTerms: false,
};

const validationSchemas = [
  Yup.object({
    firstName: Yup.string().required("Required"),
    lastName: Yup.string().required("Required"),
    username: Yup.string().min(3).required("Required"),
    dateOfBirth: Yup.string().required("Required"),
  }),

  Yup.object({
    email: Yup.string()
      .email("Invalid Email")
      .required("Required"),
    phoneNumber: Yup.string().required("Required"),
  }),

  Yup.object({
    country: Yup.string().required("Required"),
    state: Yup.string().required("Required"),
    city: Yup.string().required("Required"),
    postalCode: Yup.string().required("Required"),
    streetAddress: Yup.string().required("Required"),
  }),

  Yup.object({
    password: Yup.string()
      .min(8, "Minimum 8 characters")
      .required("Required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Required"),
    acceptTerms: Yup.boolean().oneOf(
      [true],
      "Accept Terms & Conditions"
    ),
  }),
];

const MultiStepForm = () => {
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = async (validateForm, setTouched) => {
    const errors = await validateForm();

    const currentStepFields = [
      ["firstName", "lastName", "username", "dateOfBirth"],
      ["email", "phoneNumber"],
      [
        "country",
        "state",
        "city",
        "postalCode",
        "streetAddress",
      ],
      ["password", "confirmPassword", "acceptTerms"],
    ];

    const touchedFields = {};
    currentStepFields[activeStep].forEach((field) => {
      touchedFields[field] = true;
    });

    setTouched(touchedFields);

    const hasErrors = currentStepFields[activeStep].some(
      (field) => errors[field]
    );

    if (!hasErrors) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const renderStep = ({
    values,
    errors,
    touched,
    handleChange,
  }) => {
    switch (activeStep) {
      case 0:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="First Name"
                name="firstName"
                value={values.firstName}
                onChange={handleChange}
                error={
                  touched.firstName &&
                  Boolean(errors.firstName)
                }
                helperText={
                  touched.firstName && errors.firstName
                }
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Last Name"
                name="lastName"
                value={values.lastName}
                onChange={handleChange}
                error={
                  touched.lastName &&
                  Boolean(errors.lastName)
                }
                helperText={
                  touched.lastName && errors.lastName
                }
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Username"
                name="username"
                value={values.username}
                onChange={handleChange}
                error={
                  touched.username &&
                  Boolean(errors.username)
                }
                helperText={
                  touched.username && errors.username
                }
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                type="date"
                name="dateOfBirth"
                value={values.dateOfBirth}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                value={values.email}
                onChange={handleChange}
                error={
                  touched.email && Boolean(errors.email)
                }
                helperText={touched.email && errors.email}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Phone Number"
                name="phoneNumber"
                value={values.phoneNumber}
                onChange={handleChange}
                error={
                  touched.phoneNumber &&
                  Boolean(errors.phoneNumber)
                }
                helperText={
                  touched.phoneNumber &&
                  errors.phoneNumber
                }
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Alternate Phone"
                name="alternatePhone"
                value={values.alternatePhone}
                onChange={handleChange}
              />
            </Grid>
          </Grid>
        );

      case 2:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Country"
                name="country"
                value={values.country}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="State"
                name="state"
                value={values.state}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="City"
                name="city"
                value={values.city}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Postal Code"
                name="postalCode"
                value={values.postalCode}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Street Address"
                name="streetAddress"
                value={values.streetAddress}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Apartment / Suite"
                name="apartmentSuite"
                value={values.apartmentSuite}
                onChange={handleChange}
              />
            </Grid>
          </Grid>
        );

      case 3:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                type="password"
                label="Password"
                name="password"
                value={values.password}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                type="password"
                label="Confirm Password"
                name="confirmPassword"
                value={values.confirmPassword}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    name="acceptTerms"
                    checked={values.acceptTerms}
                    onChange={handleChange}
                  />
                }
                label="Accept Terms & Conditions"
              />
            </Grid>
          </Grid>
        );

      default:
        return null;
    }
  };

  return (
    <Box
      maxWidth={900}
      mx="auto"
      p={3}
      sx={{
        bgcolor: "#fff",
        borderRadius: 3,
        boxShadow: 3,
      }}
    >
      <Typography
        variant="h4"
        align="center"
        gutterBottom
      >
        Multi Step Registration Form
      </Typography>

      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchemas[activeStep]}
        onSubmit={(values) => {
          console.log(values);
          alert("Form Submitted Successfully");
        }}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          validateForm,
          setTouched,
        }) => (
          <Form>
            {activeStep === steps.length ? (
              <Typography variant="h5">
                Form Submitted Successfully 🎉
              </Typography>
            ) : (
              <>
                {renderStep({
                  values,
                  errors,
                  touched,
                  handleChange,
                })}

                <Box
                  mt={4}
                  display="flex"
                  justifyContent="space-between"
                >
                  <Button
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    variant="outlined"
                  >
                    Previous
                  </Button>

                  {activeStep === steps.length - 1 ? (
                    <Button
                      type="submit"
                      variant="contained"
                    >
                      Submit
                    </Button>
                  ) : (
                    <Button
                      variant="contained"
                      onClick={() =>
                        handleNext(
                          validateForm,
                          setTouched
                        )
                      }
                    >
                      Next
                    </Button>
                  )}
                </Box>
              </>
            )}
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default MultiStepForm;