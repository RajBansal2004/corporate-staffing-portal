  "use client";

  import { useCallback, useEffect, useState } from "react";

  import {

    getEmployeeSalaryList,

    getEmployees,

    getSalaryStructures,

    assignEmployeeSalary,

    reviseEmployeeSalary,

  } from "../services/employeeSalary.service";

  export default function useEmployeeSalary() {

    const [loading, setLoading] = useState(false);

    const [salaryList, setSalaryList] = useState([]);

    const [employees, setEmployees] = useState([]);

    const [structures, setStructures] = useState([]);

    const [page, setPage] = useState(1);

    const [limit] = useState(10);

    const [total, setTotal] = useState(0);

    const [totalPages, setTotalPages] = useState(1);

    const loadSalaryList = useCallback(async () => {

      try {

        setLoading(true);

        const res = await getEmployeeSalaryList({

          page,

          limit,

        });

        setSalaryList(res.data || []);

        setTotal(res.total || 0);

        setTotalPages(res.totalPages || 1);

      } catch (err) {

        console.error(err);

      } finally {

        setLoading(false);

      }

    }, [page, limit]);

    const loadEmployees = async () => {

      try {

        const res = await getEmployees();

        setEmployees(res.data || []);

      } catch (err) {

        console.error(err);

      }

    };

    const loadSalaryStructures = async () => {

      try {

        const res = await getSalaryStructures();

        setStructures(res.data || []);

      } catch (err) {

        console.error(err);

      }

    };

    const assignSalary = async (payload) => {

      try {

        setLoading(true);

        const res = await assignEmployeeSalary(payload);

        await loadSalaryList();

        return res;

      } finally {

        setLoading(false);

      }

    };

    const reviseSalary = async (id, payload) => {

      try {

        setLoading(true);

        const res = await reviseEmployeeSalary(id, payload);

        await loadSalaryList();

        return res;

      } finally {

        setLoading(false);

      }

    };

    useEffect(() => {

      loadSalaryList();

    }, [loadSalaryList]);

    useEffect(() => {

      loadEmployees();

      loadSalaryStructures();

    }, []);

    return {

      loading,

      salaryList,

      employees,

      structures,

      page,

      limit,

      total,

      totalPages,

      setPage,

      assignSalary,

      reviseSalary,

      refresh: loadSalaryList,

    };

  }