frappe.ui.form.on("Employee", {
    refresh(frm) {
        setup_employee_sidebar_layout(frm);
        setup_employee_sidebar_navigation(frm);
    }
});


function setup_employee_sidebar_layout(frm) {
    const $page = frm.page.wrapper;

    $page.find('.layout-side-section').show();

    $page.find('.layout-side-section .sidebar-menu').hide();

    $page.find('.layout-main-section')
        .removeClass('col-lg-9')
        .addClass('col-lg-12');

    $page.find('.custom-employee-sidebar').remove();
}

function setup_employee_sidebar_navigation(frm) {
    const $page = frm.page.wrapper;
    const $side = $page.find('.layout-side-section');
    if (!$side.length) return;

    $page.find('.form-tabs').hide();

    const tab_refs = [];
    $page.find('.form-tabs .nav-link').each(function () {
        tab_refs.push({
            label: $(this).text().trim(),
            element: this
        });
    });

    const image = frm.doc.image
        ? frappe.utils.get_file_link(frm.doc.image)
        : '/assets/frappe/images/default-avatar.png';

    const $profile = $(`
        <div style="
            margin: 12px;
            padding: 16px;
            background: #fff;
            border-radius: 14px;
            text-align: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.06);
        ">
            <img src="${image}" style="
                width: 72px;
                height: 72px;
                border-radius: 50%;
                object-fit: cover;
                margin-bottom: 10px;
            "/>
            <div style="font-weight: 600; font-size: 14px;">
                ${frm.doc.employee_name || frm.doc.name}
            </div>
            ${frm.doc.name}
            <div>

            </div>
            </
            <div style="
                margin-top: 6px;
                display: inline-block;
                padding: 2px 10px;
                font-size: 12px;
                border-radius: 999px;
                background: #e6f4ea;
                color: #137333;
            ">
                ${frm.doc.status || "Active"}
            </div>
        </div>
    `);

    /* ---------- NAVIGATION ---------- */
    const $nav = $(`
        <div class="custom-employee-sidebar" style="
            margin: 12px;
            background: #fff;
            border-radius: 14px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.06);
            overflow: hidden;
        ">
            <div class="nav-items" style="padding: 8px;"></div>
        </div>
    `);

    $side.append($profile).append($nav);

    const nav_items = [
        "Overview",
        "Joining",
        "Address & Contacts",
        "Attendance & Leaves",
        "Salary",
        "Personal Details",
        "Employee Exit",
        "Connections"
    ];

    const $container = $nav.find('.nav-items');

    nav_items.forEach((label, idx) => {
        const $btn = $(`
            <div style="
                padding: 10px 14px;
                margin: 4px 0;
                border-radius: 8px;
                cursor: pointer;
                font-size: 13px;
            ">
                ${label}
            </div>
        `);

        $btn.on('click', function () {
            $container.children().css({
                borderLeft: 'none',
                fontWeight: '400',
                background: 'transparent'
            });

            $(this).css({
                background: '#eef2ff',
                borderLeft: '4px solid #6366f1',
                fontWeight: '600'
            });

            const tab = tab_refs.find(t => t.label === label);
            if (tab) tab.element.click();
        });

        if (idx === 0) setTimeout(() => $btn.trigger('click'), 100);

        $container.append($btn);
    });
}
