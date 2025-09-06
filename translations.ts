export const translations = {
  en: {
    app: {
      title: "Interactive Numerical Analysis",
    },
    sidebar: {
      title: "Numerical Analysis",
    },
    welcome: {
      title: "Welcome to the Interactive Numerical Analysis Course",
      description: "Your comprehensive platform to explore numerical analysis concepts through detailed explanations, interactive simulations, and real-world examples. Select a topic from the right menu to begin.",
    },
    topicviewer: {
      content_not_found: {
        title: "Content Not Found",
        description: "The selected topic is under construction. Please choose another topic from the list.",
      }
    },
    codeblock: {
      copy: "Copy Code",
      copied: "Copied!",
    },
    common: {
      introduction: "Introduction",
      theoretical_explanation: "Theoretical Explanation",
      interactive_simulation: "Interactive Simulation",
      real_world_example: {
        title: "Real-World Example"
      },
      results: "Results",
      undefined: "Undefined",
      detailed_steps: "Detailed Solution Steps",
      iterations_table: "Iterations Table",
      step_by_step_simulation: "Step-by-Step Simulation",
      function_plot: "Function Plot",
      matlab_code: "MATLAB Code",
      previous: "Previous",
      next: "Next",
      reset: "Reset",
      root: "Root",
      approximate_root_found: "Approximate Root Found",
      final_solution: "Final Solution",
      solution_found: "Solution Found",
      enter_function: "Enter the function f(x) = 0",
      function_syntax_hint: "Use JavaScript syntax. e.g., `x**3 - x - 2`. You can use `Math` functions like `Math.sin(x)`, `Math.cos(x)`, `Math.exp(x)`.",
      start_point_a: "Start Point (a)",
      end_point_b: "End Point (b)",
      tolerance: "Tolerance",
      initial_guess_x0: "Initial Guess (x₀)",
      initial_guess_x1: "Initial Guess (x₁)",
      problem_statement: "Problem Statement",
      errors: {
        invalid_function_syntax: "Invalid function syntax. Please use valid JavaScript (e.g., x**3 - x - 2).",
        invalid_interval_or_domain: "The input values (a or b) are invalid or outside the function's domain.",
        function_calculation_failed_at: "Function calculation failed at c={{c}}. Ensure the function is valid at this point.",
        invalid_inputs: "Invalid input values.",
      }
    },
    topic: {
      "errors.title": "Error Calculation",
      "error-types.title": "Absolute and Relative Error",
      "rounding-errors.title": "Rounding and Truncation Errors",
      "single-variable-equations.title": "Solving Nonlinear Equations",
      "bisection-method.title": "Bisection Method",
      "secant-method.title": "Secant Method",
      "linear-systems.title": "Systems of Linear Equations",
      "gaussian-elimination.title": "Gaussian Elimination",
      "jacobi-method.title": "Jacobi Iterative Method",
    },
    error_types: {
      intro: {
        p1: "In numerical analysis, we often deal with approximate values instead of exact true values. Therefore, it's essential to measure the accuracy of these approximations. This is done using error metrics, the most common of which are absolute error and relative error.",
      },
      absolute_error: {
        title: "Absolute Error",
        p1: "The absolute error is the absolute value of the difference between the true value and the approximate value. It gives us the magnitude of the error in the same units as the measured value.",
        where: "Where:",
        ea: "is the absolute error.",
        x: "is the true value.",
        x_prime: "is the approximate value.",
      },
      relative_error: {
        title: "Relative Error",
        p1: "The relative error is the ratio of the absolute error to the absolute value of the true value. This measure is often more useful because it contextualizes the error relative to the magnitude of the true value, giving a better indication of the error's significance.",
        note: "Note: The relative error is undefined when the true value x = 0.",
      },
      simulation: {
        p1: "Enter the values below to see the absolute and relative error calculated instantly.",
        true_value: "True Value",
        approx_value: "Approximate Value",
        invalid_input: "Enter valid values",
      },
      example: {
        p1: "Suppose the true temperature of a liquid is 30.5°C. An old thermometer gives a reading of 30.2°C, while a new digital thermometer gives a reading of 30.4°C.",
        old_thermometer: "Old Thermometer",
        old_thermometer_calc: "Absolute Error = |30.5 - 30.2| = 0.3°. Relative Error = (0.3 / 30.5) * 100% ≈ 0.98%.",
        new_thermometer: "New Thermometer",
        new_thermometer_calc: "Absolute Error = |30.5 - 30.4| = 0.1°. Relative Error = (0.1 / 30.5) * 100% ≈ 0.33%.",
        p2: "Although the difference in absolute error is small, the relative error shows that the new thermometer is approximately three times more accurate relative to the measurement's magnitude, making it the better choice.",
      },
    },
    rounding_errors: {
        truncation: {
            title: "Truncation Error",
            p1: "Truncation error arises when an infinite mathematical process is approximated by a finite one. The most common example is using a finite number of terms from a Taylor series to approximate a function's value.",
            p2: "For example, the sine function can be approximated by the series:",
            p3: "When we use only the first two terms (x - x³/6) to calculate sin(0.5), we are ignoring the rest of the infinite terms, and this omission is the source of the truncation error."
        },
        rounding: {
            title: "Rounding Error",
            p1: "Rounding error arises because computers can only store a finite number of significant digits. Irrational numbers (like π) or repeating fractions (like 1/3), which have non-terminating decimal representations, must be approximated to fit the available storage.",
            p2: "There are two common approximation methods:",
            rounding_term: "Rounding",
            rounding_desc: "Approximating a number to the nearest representable value. For example, 0.12346 rounded to 4 decimal places becomes 0.1235.",
            chopping_term: "Chopping",
            chopping_desc: "Simply 'cutting off' the extra digits without regard to their value. 0.12346 chopped to 4 decimal places becomes 0.1234.",
            p3: "In general, rounding is more accurate than chopping because it minimizes the average error."
        },
        simulation: {
            title: "Interactive Simulation for Rounding and Chopping",
            p1: "Enter a number and the number of decimal places to see the difference between rounding and chopping.",
            number: "Number",
            decimal_places: "Decimal Places",
            rounded_value: "Value after Rounding",
            chopped_value: "Value after Chopping"
        },
        propagation: {
            title: "Error Propagation",
            p1: "Small errors from rounding or truncation can accumulate and grow during a series of arithmetic operations. This phenomenon is called 'error propagation'.",
            example_title: "Example: Subtracting Nearly Equal Numbers",
            example_p1: "Suppose we want to calculate `x - y` where `x = 0.123456` and `y = 0.123444`, and our computer only retains 4 decimal places after rounding.",
            example_p2: "The relative error in this case is very large (about 733%), which shows how a loss of precision in one step can lead to a significantly inaccurate final result. This problem is known as 'catastrophic cancellation'."
        }
    },
    bisection: {
        errors: {
            different_signs: "f(a) and f(b) must have different signs to guarantee a root in the interval."
        },
        explanation: {
            p1: "The bisection method is one of the simplest and most reliable numerical methods for finding roots of nonlinear equations. It is based on the Intermediate Value Theorem, which states that if a function f(x) is continuous on the interval [a, b] and f(a) and f(b) have opposite signs, then there is at least one root of the equation f(x)=0 in this interval.",
            p2: "The method's steps are summarized by bisecting the interval [a, b] at the point c = (a+b)/2, then determining the new interval that contains the root (either [a, c] or [c, b]), and repeating this process until the width of the new interval is smaller than the required tolerance.",
        },
        problem: {
            p1: "Find the root of the equation {{funcStr}}",
            p2: "in the interval {{a}} with a tolerance of {{tol}}.",
        },
        simulation: {
            calculations_at_step: "Calculations at Step {{step}}",
            calc_fa_fc: "Calculate f(a) and f(c)",
            calc_midpoint: "Calculate midpoint (c)",
            check_sign: "Check the sign of f(a) * f(c)",
            negative_sign: "The sign is negative (< 0), so the root lies in the interval [{{a}}, {{c}}]. The new interval is [a, c] (i.e., set b = c).",
            positive_sign: "The sign is positive (> 0), so the root lies in the interval [{{c}}, {{b}}]. The new interval is [c, b] (i.e., set a = c).",
        },
        matlab_code: {
            p1: "The mathematical algorithm can be easily converted into code. Here is an example of how to implement the bisection method in MATLAB. Note that a common stopping condition is `abs(b-a)/2 > tol` because it represents the absolute error of the root."
        }
    },
    secant: {
        errors: {
            function_fail: "Function calculation failed at one of the guess points. Ensure the function and inputs are correct.",
            division_by_zero: "Division by zero is possible, f(x1) might be equal to f(x0)."
        },
        explanation: {
            p1: "The secant method is a numerical root-finding method that is similar to the Newton-Raphson method. However, instead of calculating the function's derivative (which can be difficult or computationally expensive), the method approximates the derivative using the slope of the secant line passing through two points on the function's curve.",
            p2: "The method starts with two initial points x₀ and x₁. The next point x₂ is calculated as the intersection of the secant line through (x₀, f(x₀)) and (x₁, f(x₁)) with the x-axis. This process is repeated using the last two calculated points (x₁ and x₂), and so on. This method has a high convergence rate, faster than the bisection method but slightly slower than Newton's method."
        },
        plot_title: "Function and Secant Line Plot",
        secant_line: "Secant Line",
        problem: {
            p1: "Find the root of the equation {{funcStr}}",
            p2: "using initial points {{x0}} and {{x1}} with a tolerance of {{tol}}.",
        },
        simulation: {
            calculations_at_step: "Calculations at Step {{step}}",
            calc_f_values: "Calculate function values",
            breakdown_formula: "Breakdown of the secant formula",
            apply_formula: "Apply the secant formula",
        },
        matlab_code: {
            p1: "Implementing the secant method in MATLAB is very similar to other iterative root-finding methods, where the guess values are updated in each loop cycle."
        }
    },
    gaussian: {
        errors: {
            pivot_zero: "Failure: Pivot element in row {{row}} is zero. Cannot complete elimination.",
            no_unique_solution: "Failure: Cannot solve (division by zero in back substitution). The system does not have a unique solution."
        },
        explanation: {
            p1: "Gaussian elimination is a fundamental and direct algorithm in linear algebra for solving systems of linear equations. The method consists of two main phases:",
            forward_elimination: {
                title: "Forward Elimination",
                p1: "Transforming the augmented matrix of the system [A|b] into Row Echelon Form, which is an upper triangular matrix. This is done by applying elementary row operations to make all elements below the main diagonal zero."
            },
            back_substitution: {
                title: "Back Substitution",
                p1: "After obtaining the upper triangular matrix, the system becomes easy to solve. The last equation is solved, then the result is substituted into the preceding equation to find a new variable, and so on until all variables are found."
            },
            p2: "To improve numerical stability, the 'Partial Pivoting' technique is often used, where rows are swapped to make the pivot element the one with the largest absolute value."
        },
        problem: {
            p1: "Solve the following system of linear equations using Gaussian Elimination"
        },
        enter_augmented_matrix: "Enter the Augmented Matrix [A|b] (3x4)",
        steps: {
            start: "The initial augmented matrix [A|b].",
            pivot: "Swap Row {{row1}} with Row {{row2}} (Partial Pivoting).",
            eliminate: {
                title: "Eliminate element at R{{modifiedRow}}C{{pivotRow}} using R{{pivotRow}}",
                calc_factor: "Calculate factor",
                apply_operation: "Apply row operation"
            },
            back_sub: {
                title: "Back Substitution: Calculate x{{varIndex}}",
                calc_sum_label: "Calculate sum of known terms (Σ aᵢⱼxⱼ)",
                substitute_label: "Substitute into the equation",
                solve_label: "Solve for x",
                calc_sum: "1. Calculate sum of known terms (Σ aᵢⱼxⱼ)",
                substitute: "2. Substitute into the equation",
                solve: "3. Solve for x"
            },
            final: "Back substitution is complete. The solution is found."
        },
        matlab_code: {
            p1: "Gaussian elimination can be implemented in MATLAB using nested loops for forward elimination and another loop for back substitution. The following code includes partial pivoting to increase accuracy."
        }
    },
    jacobi: {
        warnings: {
            not_diagonally_dominant_converged: "Warning: The matrix is not strictly diagonally dominant, but the solution converged.",
            not_diagonally_dominant_no_convergence: "Warning: The matrix is not strictly diagonally dominant, which may be the reason for non-convergence."
        },
        errors: {
            no_convergence: "The solution did not converge after {{maxIterations}} iterations."
        },
        explanation: {
            p1: "The Jacobi method is an iterative method for solving systems of linear equations Ax=b. This method is particularly useful when the system of equations is very large, making direct methods (like Gaussian elimination) impractical due to high computational cost and accumulation of errors.",
            p2: "The idea is based on rearranging each equation in the system to find an expression for each variable in terms of the other variables. Then, starting with an initial guess (usually a zero vector), the values of all variables are updated in each iteration using the variable values from the previous iteration.",
            p3: "A sufficient (but not always necessary) condition to guarantee the convergence of the Jacobi method is that the coefficient matrix A is 'strictly diagonally dominant', meaning the absolute value of each diagonal element is greater than the sum of the absolute values of the other elements in the same row."
        },
        problem: {
            p1: "Solve the following system of linear equations using the Jacobi method:",
            p2: "Starting with the initial guess:"
        },
        enter_system: "Enter the System of Equations (Ax = b)",
        matrix_a: "Matrix A (3x3)",
        vector_b: "Vector b",
        initial_guess: "Initial Guess x(0)",
        simulation: {
            calculations_at_step: "Calculations at Iteration k = {{step}}",
            calc_x: "Calculate x{__{varIndex}__}⁽{__{k}__}⁾",
            calc_numerator_label: "Calculate the numerator (bᵢ - Σ)",
            divide_by_diagonal_label: "Divide by the diagonal element (aᵢᵢ)",
            calc_numerator: "2. Calculate the numerator (bᵢ - Σ)",
            divide_by_diagonal: "3. Divide by the diagonal element (aᵢᵢ)"
        },
        matlab_code: {
            p1: "Implementing the Jacobi method in MATLAB involves using a loop to iterate the update process until the desired tolerance is reached. The process can be represented in matrix form for more efficient code."
        }
    }
  },
  ar: {
    app: {
      title: "مقرر التحليل العددي التفاعلي",
    },
    sidebar: {
      title: "التحليل العددي",
    },
    welcome: {
      title: "أهلاً بك في مقرر التحليل العددي التفاعلي",
      description: "منصتك المتكاملة لاستكشاف مفاهيم التحليل العددي من خلال شروحات تفصيلية، محاكاة تفاعلية، وأمثلة من واقع الحياة. اختر موضوعًا من القائمة اليمنى للبدء.",
    },
    topicviewer: {
      content_not_found: {
        title: "محتوى غير موجود",
        description: "الموضوع الذي تم اختياره قيد الإنشاء. يرجى اختيار موضوع آخر من القائمة.",
      }
    },
    codeblock: {
      copy: "نسخ الكود",
      copied: "تم النسخ!",
    },
    common: {
      introduction: "مقدمة",
      theoretical_explanation: "الشرح النظري",
      interactive_simulation: "محاكاة تفاعلية",
      real_world_example: {
        title: "مثال من الواقع"
      },
      results: "النتائج",
      undefined: "غير محدد",
      detailed_steps: "خطوات الحل التفصيلية",
      iterations_table: "جدول التكرارات",
      step_by_step_simulation: "محاكاة تفصيلية للخطوات",
      function_plot: "رسم الدالة",
      matlab_code: "كود MATLAB",
      previous: "السابق",
      next: "التالي",
      reset: "إعادة تعيين",
      root: "الجذر",
      approximate_root_found: "تم إيجاد الجذر التقريبي",
      final_solution: "الحل النهائي",
      solution_found: "تم إيجاد الحل",
      enter_function: "أدخل الدالة f(x) = 0",
      function_syntax_hint: "استخدم صيغة JavaScript. مثال: `x**3 - x - 2`. يمكنك استخدام دوال `Math` مثل `Math.sin(x)`, `Math.cos(x)`, `Math.exp(x)`.",
      start_point_a: "نقطة البداية (a)",
      end_point_b: "نقطة النهاية (b)",
      tolerance: "الدقة (Tolerance)",
      initial_guess_x0: "التخمين الأولي (x₀)",
      initial_guess_x1: "التخمين الأولي (x₁)",
      problem_statement: "السؤال المطروح",
      errors: {
        invalid_function_syntax: "صيغة الدالة غير صحيحة. يرجى استخدام صيغة JavaScript صالحة (مثال: x**3 - x - 2).",
        invalid_interval_or_domain: "القيم المدخلة (a أو b) غير صالحة أو خارج نطاق الدالة.",
        function_calculation_failed_at: "فشل حساب الدالة عند c={{c}}. تأكد من صحة الدالة في هذه النقطة.",
        invalid_inputs: "المدخلات تحتوي على قيم غير صالحة.",
      }
    },
    topic: {
      "errors.title": "حساب الأخطاء",
      "error-types.title": "الخطأ المطلق والنسبي",
      "rounding-errors.title": "أخطاء التدوير والقطع",
      "single-variable-equations.title": "حل المعادلات غير الخطية",
      "bisection-method.title": "طريقة التنصيف المتكرر",
      "secant-method.title": "طريقة القواطع",
      "linear-systems.title": "نظم المعادلات الخطية",
      "gaussian-elimination.title": "طريقة جاوس للحذف",
      "jacobi-method.title": "طريقة جاكوبي التكرارية",
    },
    error_types: {
      intro: {
        p1: "في التحليل العددي، نتعامل غالبًا مع قيم تقريبية بدلاً من القيم الحقيقية الدقيقة. لذلك، من الضروري قياس مدى دقة هذه التقريبات. يتم ذلك باستخدام مقاييس الخطأ، وأشهرها الخطأ المطلق والخطأ النسبي.",
      },
      absolute_error: {
        title: "الخطأ المطلق",
        p1: "الخطأ المطلق هو القيمة المطلقة للفرق بين القيمة الحقيقية والقيمة التقريبية. إنه يعطينا مقدار الخطأ بنفس وحدات القيمة المقاسة.",
        where: "حيث أن:",
        ea: "هو الخطأ المطلق.",
        x: "هي القيمة الحقيقية.",
        x_prime: "هي القيمة التقريبية.",
      },
      relative_error: {
        title: "الخطأ النسبي",
        p1: "الخطأ النسبي هو نسبة الخطأ المطلق إلى القيمة المطلقة للقيمة الحقيقية. غالبًا ما يكون هذا المقياس أكثر فائدة لأنه يضع الخطأ في سياق حجم القيمة الحقيقية، مما يعطي مؤشرًا أفضل على أهمية الخطأ.",
        note: "ملاحظة: الخطأ النسبي غير مُعرَّف عندما تكون القيمة الحقيقية x = 0.",
      },
      simulation: {
        p1: "أدخل القيم أدناه لرؤية حساب الخطأ المطلق والنسبي بشكل فوري.",
        true_value: "القيمة الحقيقية",
        approx_value: "القيمة التقريبية",
        invalid_input: "أدخل قيمًا صالحة",
      },
      example: {
        p1: "لنفترض أن درجة الحرارة الحقيقية لسائل هي 30.5 درجة مئوية. مقياس حرارة قديم يعطي قراءة 30.2 درجة مئوية، بينما مقياس حرارة رقمي جديد يعطي قراءة 30.4 درجة مئوية.",
        old_thermometer: "المقياس القديم",
        old_thermometer_calc: "الخطأ المطلق = |30.5 - 30.2| = 0.3 درجة. الخطأ النسبي = (0.3 / 30.5) * 100% ≈ 0.98%.",
        new_thermometer: "المقياس الجديد",
        new_thermometer_calc: "الخطأ المطلق = |30.5 - 30.4| = 0.1 درجة. الخطأ النسبي = (0.1 / 30.5) * 100% ≈ 0.33%.",
        p2: "على الرغم من أن الفرق في الخطأ المطلق صغير، يُظهر الخطأ النسبي أن المقياس الجديد أكثر دقة بثلاث مرات تقريبًا بالنسبة لحجم القياس، مما يجعله الخيار الأفضل.",
      },
    },
    rounding_errors: {
        truncation: {
            title: "خطأ القطع (Truncation Error)",
            p1: "ينشأ خطأ القطع عندما يتم تقريب عملية رياضية لا نهائية بعملية منتهية. المثال الأكثر شيوعًا هو استخدام عدد محدود من الحدود في متسلسلة تايلور لتقريب قيمة دالة.",
            p2: "على سبيل المثال، يمكن تقريب دالة الجيب (sin(x)) بالمتسلسلة:",
            p3: "عندما نستخدم فقط أول حدين (x - x³/6) لحساب sin(0.5)، فإننا نتجاهل بقية الحدود اللانهائية، وهذا التجاهل هو مصدر خطأ القطع."
        },
        rounding: {
            title: "خطأ التدوير (Rounding Error)",
            p1: "ينشأ خطأ التدوير لأن أجهزة الكمبيوتر لا يمكنها تخزين سوى عدد محدود من الأرقام المعنوية. الأعداد غير النسبية (مثل π) أو الكسور الدورية (مثل 1/3) التي لها تمثيل عشري غير منتهٍ، يجب تقريبها لتناسب مساحة التخزين المتاحة.",
            p2: "هناك طريقتان شائعتان للتقريب:",
            rounding_term: "التدوير (Rounding)",
            rounding_desc: "تقريب الرقم إلى أقرب قيمة قابلة للتمثيل. على سبيل المثال، 0.12346 مقربة إلى 4 أرقام عشرية تصبح 0.1235.",
            chopping_term: "القطع (Chopping)",
            chopping_desc: "ببساطة 'قطع' الأرقام الزائدة دون النظر إلى قيمتها. 0.12346 مقطوعة إلى 4 أرقام عشرية تصبح 0.1234.",
            p3: "بشكل عام، التدوير أكثر دقة من القطع لأنه يقلل من متوسط الخطأ."
        },
        simulation: {
            title: "محاكاة تفاعلية للتدوير والقطع",
            p1: "أدخل رقمًا وعدد الخانات العشرية لترى الفرق بين التدوير والقطع.",
            number: "الرقم",
            decimal_places: "عدد الخانات العشرية",
            rounded_value: "القيمة بعد التدوير",
            chopped_value: "القيمة بعد القطع"
        },
        propagation: {
            title: "انتشار الخطأ (Error Propagation)",
            p1: "الأخطاء الصغيرة الناتجة عن التدوير أو القطع يمكن أن تتراكم وتنمو خلال سلسلة من العمليات الحسابية. هذه الظاهرة تسمى 'انتشار الخطأ'.",
            example_title: "مثال: طرح أعداد متقاربة",
            example_p1: "لنفترض أننا نريد حساب `x - y` حيث `x = 0.123456` و `y = 0.123444`، وأن جهاز الكمبيوتر لدينا يحتفظ بـ 4 أرقام عشرية فقط بعد التدوير.",
            example_p2: "الخطأ النسبي في هذه الحالة كبير جدًا (حوالي 733%)، مما يوضح كيف يمكن أن يؤدي فقدان الدقة في خطوة واحدة إلى نتيجة نهائية غير دقيقة بشكل كبير. تُعرف هذه المشكلة باسم 'الفقدان الكارثي للأرقام المعنوية'."
        }
    },
    bisection: {
        errors: {
            different_signs: "f(a) و f(b) يجب أن تكون لهما إشارات مختلفة لضمان وجود جذر في الفترة."
        },
        explanation: {
            p1: "طريقة التنصيف هي إحدى أبسط الطرق العددية وأكثرها موثوقية لإيجاد جذور المعادلات غير الخطية. تعتمد الطريقة على نظرية القيمة المتوسطة، والتي تنص على أنه إذا كانت الدالة f(x) مستمرة في الفترة [a, b] وكانت f(a) و f(b) مختلفتين في الإشارة، فإنه يوجد على الأقل جذر واحد للمعادلة f(x)=0 في هذه الفترة.",
            p2: "تتلخص خطوات الطريقة في تقسيم الفترة [a, b] إلى نصفين متساويين عند النقطة c = (a+b)/2، ثم تحديد الفترة الجديدة التي تحتوي على الجذر (إما [a, c] أو [c, b])، وتكرار هذه العملية حتى يصبح عرض الفترة الجديدة أصغر من قيمة الدقة (Tolerance) المطلوبة.",
        },
        problem: {
            p1: "أوجد جذر المعادلة {{funcStr}}",
            p2: "في الفترة {{a}} بدقة تصل إلى {{tol}}.",
        },
        simulation: {
            calculations_at_step: "الحسابات في الخطوة {{step}}",
            calc_fa_fc: "حساب f(a) و f(c)",
            calc_midpoint: "حساب نقطة المنتصف (c)",
            check_sign: "التحقق من إشارة f(a) * f(c)",
            negative_sign: "الإشارة سالبة (&lt; 0), لذا الجذر يقع في الفترة [{{a}}, {{c}}]. الفترة الجديدة هي [a, c] (أي نضع b = c).",
            positive_sign: "الإشارة موجبة (&gt; 0), لذا الجذر يقع في الفترة [{{c}}, {{b}}]. الفترة الجديدة هي [c, b] (أي نضع a = c).",
        },
        matlab_code: {
            p1: "يمكن تحويل الخوارزمية الرياضية بسهولة إلى كود برمجي. إليك مثال لكيفية تنفيذ طريقة التنصيف في MATLAB، مع ملاحظة أن شرط التوقف الشائع هو `abs(b-a)/2 > tol` لأنه يمثل الخطأ المطلق للجذر."
        }
    },
    secant: {
        errors: {
            function_fail: "فشل حساب الدالة عند إحدى نقاط التخمين. تأكد من صحة الدالة والمدخلات.",
            division_by_zero: "فشل القسمة على صفر، قد يكون f(x1) = f(x0)."
        },
        explanation: {
            p1: "طريقة القواطع هي طريقة عددية لإيجاد جذور المعادلات، وهي تشبه طريقة نيوتن-رافسون. لكن بدلاً من حساب مشتقة الدالة (والتي قد تكون صعبة أو مكلفة حسابيًا)، تقوم الطريقة بتقريب المشتقة باستخدام ميل الخط القاطع الذي يمر عبر نقطتين على منحنى الدالة.",
            p2: "تبدأ الطريقة بنقطتين أوليتين x₀ و x₁. ثم يتم حساب النقطة التالية x₂ كنقطة تقاطع الخط القاطع المار بالنقطتين (x₀, f(x₀)) و (x₁, f(x₁)) مع محور السينات. تتكرر هذه العملية باستخدام آخر نقطتين تم حسابهما (x₁ و x₂)، وهكذا. تتميز هذه الطريقة بسرعة تقارب عالية، أسرع من طريقة التنصيف ولكنها أبطأ قليلاً من طريقة نيوتن."
        },
        plot_title: "رسم الدالة والقاطع",
        secant_line: "خط القاطع",
        problem: {
            p1: "أوجد جذر المعادلة {{funcStr}}",
            p2: "باستخدام النقطتين الأوليتين {{x0}} و {{x1}} بدقة تصل إلى {{tol}}.",
        },
        simulation: {
            calculations_at_step: "الحسابات في الخطوة {{step}}",
            calc_f_values: "حساب قيم الدوال",
            breakdown_formula: "تفكيك صيغة القاطع",
            apply_formula: "تطبيق صيغة القاطع",
        },
        matlab_code: {
            p1: "تنفيذ طريقة القواطع في MATLAB يشبه إلى حد كبير الطرق التكرارية الأخرى للعثور على الجذور، حيث يتم تحديث قيم التخمينات في كل دورة من الحلقة."
        }
    },
    gaussian: {
        errors: {
            pivot_zero: "فشل: العنصر المحوري في الصف {{row}} يساوي صفر. لا يمكن إكمال الحذف.",
            no_unique_solution: "فشل: لا يمكن الحل (قسمة على صفر في التعويض الخلفي). النظام ليس له حل وحيد."
        },
        explanation: {
            p1: "طريقة جاوس للحذف هي خوارزمية أساسية ومباشرة في الجبر الخطي لحل أنظمة المعادلات الخطية. تتكون الطريقة من مرحلتين رئيسيتين:",
            forward_elimination: {
                title: "الحذف الأمامي",
                p1: "تحويل المصفوفة الموسعة للنظام [A|b] إلى صيغة الصف المدرج (Row Echelon Form)، وهي مصفوفة مثلثية عليا. يتم ذلك عن طريق تطبيق عمليات الصف الأولية لجعل جميع العناصر تحت القطر الرئيسي تساوي صفرًا."
            },
            back_substitution: {
                title: "التعويض الخلفي",
                p1: "بعد الحصول على المصفوفة المثلثية العليا، يصبح النظام سهل الحل. يتم حل المعادلة الأخيرة، ثم يتم التعويض بالنتيجة في المعادلة التي تسبقها للعثور على متغير جديد، وهكذا حتى يتم العثور على جميع المتغيرات."
            },
            p2: "لتحسين الاستقرار العددي، غالبًا ما يتم استخدام تقنية 'الارتكاز الجزئي' (Partial Pivoting)، حيث يتم تبديل الصفوف لجعل العنصر المحوري (Pivot) هو الأكبر قيمة مطلقة."
        },
        problem: {
            p1: "حل نظام المعادلات الخطي التالي باستخدام طريقة جاوس للحذف"
        },
        enter_augmented_matrix: "إدخال المصفوفة الموسعة [A|b] (3x4)",
        steps: {
            start: "المصفوفة الموسعة الأولية [A|b].",
            pivot: "تبديل الصف {{row1}} مع الصف {{row2}} (ارتكاز جزئي).",
            eliminate: {
                title: "تصفير العنصر في R{{modifiedRow}}C{{pivotRow}} باستخدام R{{pivotRow}}",
                calc_factor: "حساب المُعامل",
                apply_operation: "تطبيق عملية الصف"
            },
            back_sub: {
                title: "التعويض الخلفي: حساب x{{varIndex}}",
                calc_sum_label: "حساب مجموع الحدود المعلومة (Σ aᵢⱼxⱼ)",
                substitute_label: "التعويض في المعادلة",
                solve_label: "الحل للمتغير",
                calc_sum: "1. حساب مجموع الحدود المعلومة (Σ aᵢⱼxⱼ)",
                substitute: "2. التعويض في المعادلة",
                solve: "3. الحل للمتغير"
            },
            final: "اكتمل التعويض الخلفي. تم إيجاد الحل."
        },
        matlab_code: {
            p1: "يمكن تنفيذ طريقة جاوس للحذف في MATLAB باستخدام حلقات متداخلة لإجراء عمليات الحذف الأمامي ثم حلقة أخرى للتعويض الخلفي. الكود التالي يتضمن الارتكاز الجزئي لزيادة الدقة."
        }
    },
    jacobi: {
        warnings: {
            not_diagonally_dominant_converged: "تحذير: المصفوفة ليست مهيمنة قطريًا بشكل صارم، لكن الحل قد تقارب.",
            not_diagonally_dominant_no_convergence: "تحذير: المصفوفة ليست مهيمنة قطريًا بشكل صارم، وهذا قد يكون سبب عدم التقارب."
        },
        errors: {
            no_convergence: "الحل لم يتقارب بعد {{maxIterations}} تكرار."
        },
        explanation: {
            p1: "طريقة جاكوبي هي طريقة تكرارية لحل أنظمة المعادلات الخطية Ax=b. تُستخدم هذه الطريقة بشكل خاص عندما يكون نظام المعادلات كبيرًا جدًا، مما يجعل الطرق المباشرة (مثل حذف جاوس) غير عملية بسبب التكلفة الحسابية العالية وتراكم الأخطاء.",
            p2: "تعتمد الفكرة على إعادة ترتيب كل معادلة في النظام لإيجاد تعبير لكل متغير بدلالة المتغيرات الأخرى. ثم، بدءًا من تخمين أولي (عادةً متجه صفري)، يتم تحديث قيم جميع المتغيرات في كل تكرار باستخدام قيم المتغيرات من التكرار السابق.",
            p3: "الشرط الكافي (وليس الضروري دائمًا) لضمان تقارب طريقة جاكوبي هو أن تكون مصفوفة المعاملات A 'مهيمنة قطريًا بشكل صارم' (Strictly Diagonally Dominant)، أي أن القيمة المطلقة لكل عنصر على القطر الرئيسي أكبر من مجموع القيم المطلقة لباقي العناصر في نفس الصف."
        },
        problem: {
            p1: "حل نظام المعادلات الخطي التالي باستخدام طريقة جاكوبي:",
            p2: "بالبدء من التخمين الأولي:"
        },
        enter_system: "إدخال نظام المعادلات (Ax = b)",
        matrix_a: "المصفوفة A (3x3)",
        vector_b: "المتجه b",
        initial_guess: "التخمين الأولي x(0)",
        simulation: {
            calculations_at_step: "الحسابات في التكرار k = {{step}}",
            calc_x: "حساب x{__{varIndex}__}⁽{__{k}__}⁾",
            calc_numerator_label: "حساب البسط (bᵢ - Σ)",
            divide_by_diagonal_label: "القسمة على العنصر القطري (aᵢᵢ)",
            calc_numerator: "2. حساب البسط (bᵢ - Σ)",
            divide_by_diagonal: "3. Divide by the diagonal element (aᵢᵢ)"
        },
        matlab_code: {
            p1: "تنفيذ طريقة جاكوبي في MATLAB يتضمن استخدام حلقة لتكرار عملية التحديث حتى يتم الوصول إلى الدقة المطلوبة. يمكن تمثيل العملية بشكل مصفوفي ليكون الكود أكثر كفاءة."
        }
    }
  }
};