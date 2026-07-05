import sqlite3
import os
from datetime import datetime

DATABASE_NAME = 'students.db'
SCHEMA_FILE = 'schema.sql'

def get_db_connection():
    """Returns a sqlite3 connection with Row factory enabled."""
    conn = sqlite3.connect(DATABASE_NAME)
    conn.row_factory = sqlite3.Row
    # Enable foreign keys just in case
    conn.execute('PRAGMA foreign_keys = ON;')
    return conn

def init_db():
    """Initializes the database if it doesn't already exist or contains no tables."""
    # We only initialize if the database file does not exist or is empty
    db_exists = os.path.exists(DATABASE_NAME)
    
    # Check if 'students' table exists even if file exists
    should_init = not db_exists
    if db_exists:
        try:
            conn = get_db_connection()
            cursor = conn.cursor()
            cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='students';")
            if not cursor.fetchone():
                should_init = True
            conn.close()
        except sqlite3.Error:
            should_init = True

    if should_init:
        print("Initializing database from schema...")
        if os.path.exists(SCHEMA_FILE):
            with open(SCHEMA_FILE, 'r') as f:
                schema_sql = f.read()
            conn = get_db_connection()
            conn.executescript(schema_sql)
            conn.commit()
            conn.close()
            print("Database initialized successfully.")
        else:
            print(f"Error: Schema file '{SCHEMA_FILE}' not found. Cannot initialize database.")

def generate_student_id():
    """
    Generates a unique, user-friendly student ID.
    Format: STU-YYYY-XXXX where YYYY is current year, XXXX is sequential padded integer.
    """
    current_year = datetime.now().strftime('%Y')
    prefix = f"STU-{current_year}-"
    
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Query for the latest student ID generated this year
    cursor.execute(
        "SELECT student_id FROM students WHERE student_id LIKE ? ORDER BY student_id DESC LIMIT 1",
        (f"{prefix}%",)
    )
    row = cursor.fetchone()
    
    if row:
        last_id = row['student_id']
        try:
            # Extract the numeric sequence part and increment
            sequence_str = last_id.split('-')[-1]
            next_sequence = int(sequence_str) + 1
        except (ValueError, IndexError):
            next_sequence = 1
    else:
        next_sequence = 1
        
    conn.close()
    
    # Pad to 4 digits (e.g., 0001, 0002)
    return f"{prefix}{next_sequence:04d}"

def get_all_students(search_query=None):
    """Retrieves students. Supports optional search filter across multiple columns."""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    if search_query:
        # Search query clean up
        q = f"%{search_query.strip()}%"
        query = """
            SELECT * FROM students 
            WHERE student_id LIKE ? 
               OR name LIKE ? 
               OR email LIKE ? 
               OR phone LIKE ? 
               OR course LIKE ? 
               OR address LIKE ?
            ORDER BY created_at DESC
        """
        cursor.execute(query, (q, q, q, q, q, q))
    else:
        cursor.execute("SELECT * FROM students ORDER BY created_at DESC")
        
    students = cursor.fetchall()
    conn.close()
    return students

def get_student_by_id(id):
    """Retrieves a student record by its database primary key ID."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM students WHERE id = ?", (id,))
    student = cursor.fetchone()
    conn.close()
    return student

def check_email_exists(email, exclude_id=None):
    """Checks if an email is already registered, optionally excluding a specific record ID."""
    conn = get_db_connection()
    cursor = conn.cursor()
    if exclude_id:
        cursor.execute("SELECT id FROM students WHERE email = ? AND id != ?", (email, exclude_id))
    else:
        cursor.execute("SELECT id FROM students WHERE email = ?", (email,))
    row = cursor.fetchone()
    conn.close()
    return row is not None

def insert_student(name, email, phone, course, dob, address):
    """Inserts a new student and returns the generated student_id or raises an Exception."""
    # Generate ID
    student_id = generate_student_id()
    
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            """
            INSERT INTO students (student_id, name, email, phone, course, dob, address)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            """,
            (student_id, name.strip(), email.strip(), phone.strip(), course.strip(), dob, address.strip())
        )
        conn.commit()
    except sqlite3.IntegrityError as e:
        conn.close()
        raise e
    
    conn.close()
    return student_id

def update_student(id, name, email, phone, course, dob, address):
    """Updates student records."""
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute(
            """
            UPDATE students 
            SET name = ?, email = ?, phone = ?, course = ?, dob = ?, address = ?
            WHERE id = ?
            """,
            (name.strip(), email.strip(), phone.strip(), course.strip(), dob, address.strip(), id)
        )
        conn.commit()
    except sqlite3.IntegrityError as e:
        conn.close()
        raise e
    
    conn.close()

def delete_student(id):
    """Deletes a student record."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM students WHERE id = ?", (id,))
    conn.commit()
    conn.close()

def get_metrics():
    """Computes dashboard metrics: Total students, total unique courses, and new registrations."""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Total students
    cursor.execute("SELECT COUNT(*) FROM students")
    total_students = cursor.fetchone()[0]
    
    # Unique courses count
    cursor.execute("SELECT COUNT(DISTINCT course) FROM students")
    total_courses = cursor.fetchone()[0]
    
    # New registrations in last 30 days
    # SQLite datetime functions: datetime('now', '-30 days')
    cursor.execute("SELECT COUNT(*) FROM students WHERE created_at >= datetime('now', '-30 days')")
    new_registrations = cursor.fetchone()[0]
    
    conn.close()
    
    return {
        'total_students': total_students,
        'total_courses': total_courses,
        'new_registrations': new_registrations
    }
