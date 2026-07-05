import re
from flask import Flask, render_template, request, redirect, url_for, flash
from database import (
    init_db,
    get_all_students,
    get_student_by_id,
    insert_student,
    update_student,
    delete_student,
    get_metrics,
    check_email_exists
)

app = Flask(__name__)
# Secure secret key for handling flash messages/sessions
app.secret_key = 'sec_student_mgmt_key_v1_gradient_indigo_violet'

# Email regular expression validator
EMAIL_REGEX = re.compile(r'^[\w\.-]+@[\w\.-]+\.\w+$')

@app.before_request
def setup_database():
    """Ensure database exists and is initialized before handling requests."""
    # Runs init_db. If already initialized, it returns quickly.
    init_db()

@app.route('/')
@app.route('/students')
def index():
    """Dashboard and student list route. Supports search parameter 'q'."""
    search_query = request.args.get('q', '')
    
    # Retrieve metrics and students
    try:
        metrics = get_metrics()
        students = get_all_students(search_query)
    except Exception as e:
        app.logger.error(f"Database error on index: {e}")
        flash("Could not connect to database. Please make sure the database is configured properly.", "danger")
        metrics = {'total_students': 0, 'total_courses': 0, 'new_registrations': 0}
        students = []

    return render_template(
        'index.html',
        students=students,
        metrics=metrics,
        search_query=search_query
    )

@app.route('/student/add', methods=['GET', 'POST'])
def add_student():
    """Adds a new student to the system."""
    if request.method == 'POST':
        # Retrieve form data
        name = request.form.get('name', '').strip()
        email = request.form.get('email', '').strip()
        phone = request.form.get('phone', '').strip()
        course = request.form.get('course', '').strip()
        dob = request.form.get('dob', '').strip()
        address = request.form.get('address', '').strip()

        # Prefilled dictionary in case of validation failures
        form_data = {
            'name': name,
            'email': email,
            'phone': phone,
            'course': course,
            'dob': dob,
            'address': address
        }

        # Server-side validation
        errors = []
        if not name:
            errors.append("Full Name is required.")
        if not email:
            errors.append("Email address is required.")
        elif not EMAIL_REGEX.match(email):
            errors.append("Please enter a valid email address.")
        if not phone:
            errors.append("Phone number is required.")
        if not course:
            errors.append("Course is required.")
        if not dob:
            errors.append("Date of Birth is required.")
        if not address:
            errors.append("Address is required.")

        # Check email uniqueness
        if email and not errors:
            if check_email_exists(email):
                errors.append(f"Email '{email}' is already registered to another student.")

        if errors:
            for error in errors:
                flash(error, "danger")
            return render_template('add_student.html', form_data=form_data)

        # Database Insertion
        try:
            student_id = insert_student(name, email, phone, course, dob, address)
            flash(f"Student registered successfully! Generated Student ID: {student_id}", "success")
            return redirect(url_for('index'))
        except Exception as e:
            app.logger.error(f"Error registering student: {e}")
            flash("An error occurred while saving the student details. Please try again.", "danger")
            return render_template('add_student.html', form_data=form_data)

    return render_template('add_student.html', form_data={})

@app.route('/student/edit/<int:id>', methods=['GET', 'POST'])
def edit_student(id):
    """Modifies an existing student's records."""
    student = get_student_by_id(id)
    if not student:
        flash("Student record not found.", "warning")
        return redirect(url_for('index'))

    if request.method == 'POST':
        # Retrieve form data
        name = request.form.get('name', '').strip()
        email = request.form.get('email', '').strip()
        phone = request.form.get('phone', '').strip()
        course = request.form.get('course', '').strip()
        dob = request.form.get('dob', '').strip()
        address = request.form.get('address', '').strip()

        # Prefilled dictionary for re-render
        form_data = {
            'id': id,
            'student_id': student['student_id'],
            'name': name,
            'email': email,
            'phone': phone,
            'course': course,
            'dob': dob,
            'address': address
        }

        # Server-side validation
        errors = []
        if not name:
            errors.append("Full Name is required.")
        if not email:
            errors.append("Email address is required.")
        elif not EMAIL_REGEX.match(email):
            errors.append("Please enter a valid email address.")
        if not phone:
            errors.append("Phone number is required.")
        if not course:
            errors.append("Course is required.")
        if not dob:
            errors.append("Date of Birth is required.")
        if not address:
            errors.append("Address is required.")

        # Check email uniqueness (excluding current student ID)
        if email and not errors:
            if check_email_exists(email, exclude_id=id):
                errors.append(f"Email '{email}' is already registered to another student.")

        if errors:
            for error in errors:
                flash(error, "danger")
            return render_template('edit_student.html', student=form_data)

        # Database Update
        try:
            update_student(id, name, email, phone, course, dob, address)
            flash(f"Student record '{student['student_id']}' updated successfully!", "success")
            return redirect(url_for('index'))
        except Exception as e:
            app.logger.error(f"Error updating student: {e}")
            flash("An error occurred while saving the updates. Please try again.", "danger")
            return render_template('edit_student.html', student=form_data)

    return render_template('edit_student.html', student=student)

@app.route('/student/delete/<int:id>', methods=['POST'])
def delete_student_route(id):
    """Deletes a student record from the database."""
    student = get_student_by_id(id)
    if not student:
        flash("Student record not found.", "warning")
        return redirect(url_for('index'))

    try:
        delete_student(id)
        flash(f"Student record '{student['name']}' ({student['student_id']}) has been deleted.", "success")
    except Exception as e:
        app.logger.error(f"Error deleting student: {e}")
        flash("An error occurred while deleting the student record.", "danger")
        
    return redirect(url_for('index'))

# Custom Error Handlers
@app.errorhandler(404)
def page_not_found(e):
    """Renders a beautiful 404 error page."""
    return render_template('errors/404.html'), 404

@app.errorhandler(500)
def internal_server_error(e):
    """Renders a beautiful 500 error page."""
    return render_template('errors/500.html'), 500

if __name__ == '__main__':
    # Initialize the database table before running
    init_db()
    # Run application in dev server
    app.run(debug=True)
