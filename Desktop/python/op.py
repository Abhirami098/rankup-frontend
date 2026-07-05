a = float(input("Enter first number:"))
b = float(input("Enter second number:"))
oprtn = input("Enter operation(+, -, *, /):")

if oprtn == '+':
    print("Result:", a + b)
elif oprtn == '-':
    print("Result:", a - b)
elif oprtn == '*':
    print("Result:", a * b)   
elif oprtn == '/':
    if b == 0:
        print("Error: Cannot divide by zero")
    else:
        print("Result:", a / b)
else:
    print("Invalid operation.")


elif choice == 2:
            search_name = input("enter the contact name")
        if search_name in contact:
            print(search_name,"'s contact number is ",contact[search_name])
        else:
            print("Name not found in contact book")