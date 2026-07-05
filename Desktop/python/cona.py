contact = {}


def display_contact():
    print("Name\t\tContact Number")
    for key in contact:
        print("{}\t\t{}".format(key,contact.get(key)))

while true:
    choice = int(input("1.Add new contact \n 2.diplay all contact \n 3.Update a contact \n 4.Delete a contact \n 5.Exit \n Enter your choice"))
    if choice ==1:
        name = input("enter the contact name")
        phone = input("enter the mobile number")
        contact[name] = phone
    elif choice == 2:
        if not contact:
            print("empty contact book")       
        else:
            display_contact() 
    elif choice == 3:     
        update_contact = input("Enter the contact to be updated ")                    
if update_contact in contact:
    phone = input("enter mobile number")
    contact [update_contact]=phone
    print("contact updated")
    display_contact()
else:
    print("Name is not found in contact book")
 elif choice == 4:
    del_contact = input("Enter the contact to b delected")
    if del_contact in contact:
    confirm = input("Do you want to delete this contact yes/no?")
if confirm =='yes'  or confirm =='no' :
    contact.pop(del_contact)
    display_contact()
else:
    break



