import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model StudentSubject
 *
 */
export type StudentSubjectModel = runtime.Types.Result.DefaultSelection<Prisma.$StudentSubjectPayload>;
export type AggregateStudentSubject = {
    _count: StudentSubjectCountAggregateOutputType | null;
    _avg: StudentSubjectAvgAggregateOutputType | null;
    _sum: StudentSubjectSumAggregateOutputType | null;
    _min: StudentSubjectMinAggregateOutputType | null;
    _max: StudentSubjectMaxAggregateOutputType | null;
};
export type StudentSubjectAvgAggregateOutputType = {
    id: number | null;
    studentId: number | null;
    subjectId: number | null;
    classId: number | null;
};
export type StudentSubjectSumAggregateOutputType = {
    id: number | null;
    studentId: number | null;
    subjectId: number | null;
    classId: number | null;
};
export type StudentSubjectMinAggregateOutputType = {
    id: number | null;
    studentId: number | null;
    subjectId: number | null;
    classId: number | null;
    isNotRevoke: boolean | null;
};
export type StudentSubjectMaxAggregateOutputType = {
    id: number | null;
    studentId: number | null;
    subjectId: number | null;
    classId: number | null;
    isNotRevoke: boolean | null;
};
export type StudentSubjectCountAggregateOutputType = {
    id: number;
    studentId: number;
    subjectId: number;
    classId: number;
    isNotRevoke: number;
    _all: number;
};
export type StudentSubjectAvgAggregateInputType = {
    id?: true;
    studentId?: true;
    subjectId?: true;
    classId?: true;
};
export type StudentSubjectSumAggregateInputType = {
    id?: true;
    studentId?: true;
    subjectId?: true;
    classId?: true;
};
export type StudentSubjectMinAggregateInputType = {
    id?: true;
    studentId?: true;
    subjectId?: true;
    classId?: true;
    isNotRevoke?: true;
};
export type StudentSubjectMaxAggregateInputType = {
    id?: true;
    studentId?: true;
    subjectId?: true;
    classId?: true;
    isNotRevoke?: true;
};
export type StudentSubjectCountAggregateInputType = {
    id?: true;
    studentId?: true;
    subjectId?: true;
    classId?: true;
    isNotRevoke?: true;
    _all?: true;
};
export type StudentSubjectAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which StudentSubject to aggregate.
     */
    where?: Prisma.StudentSubjectWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of StudentSubjects to fetch.
     */
    orderBy?: Prisma.StudentSubjectOrderByWithRelationInput | Prisma.StudentSubjectOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.StudentSubjectWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` StudentSubjects from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` StudentSubjects.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned StudentSubjects
    **/
    _count?: true | StudentSubjectCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: StudentSubjectAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: StudentSubjectSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: StudentSubjectMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: StudentSubjectMaxAggregateInputType;
};
export type GetStudentSubjectAggregateType<T extends StudentSubjectAggregateArgs> = {
    [P in keyof T & keyof AggregateStudentSubject]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateStudentSubject[P]> : Prisma.GetScalarType<T[P], AggregateStudentSubject[P]>;
};
export type StudentSubjectGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StudentSubjectWhereInput;
    orderBy?: Prisma.StudentSubjectOrderByWithAggregationInput | Prisma.StudentSubjectOrderByWithAggregationInput[];
    by: Prisma.StudentSubjectScalarFieldEnum[] | Prisma.StudentSubjectScalarFieldEnum;
    having?: Prisma.StudentSubjectScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: StudentSubjectCountAggregateInputType | true;
    _avg?: StudentSubjectAvgAggregateInputType;
    _sum?: StudentSubjectSumAggregateInputType;
    _min?: StudentSubjectMinAggregateInputType;
    _max?: StudentSubjectMaxAggregateInputType;
};
export type StudentSubjectGroupByOutputType = {
    id: number;
    studentId: number;
    subjectId: number;
    classId: number;
    isNotRevoke: boolean;
    _count: StudentSubjectCountAggregateOutputType | null;
    _avg: StudentSubjectAvgAggregateOutputType | null;
    _sum: StudentSubjectSumAggregateOutputType | null;
    _min: StudentSubjectMinAggregateOutputType | null;
    _max: StudentSubjectMaxAggregateOutputType | null;
};
type GetStudentSubjectGroupByPayload<T extends StudentSubjectGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<StudentSubjectGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof StudentSubjectGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], StudentSubjectGroupByOutputType[P]> : Prisma.GetScalarType<T[P], StudentSubjectGroupByOutputType[P]>;
}>>;
export type StudentSubjectWhereInput = {
    AND?: Prisma.StudentSubjectWhereInput | Prisma.StudentSubjectWhereInput[];
    OR?: Prisma.StudentSubjectWhereInput[];
    NOT?: Prisma.StudentSubjectWhereInput | Prisma.StudentSubjectWhereInput[];
    id?: Prisma.IntFilter<"StudentSubject"> | number;
    studentId?: Prisma.IntFilter<"StudentSubject"> | number;
    subjectId?: Prisma.IntFilter<"StudentSubject"> | number;
    classId?: Prisma.IntFilter<"StudentSubject"> | number;
    isNotRevoke?: Prisma.BoolFilter<"StudentSubject"> | boolean;
};
export type StudentSubjectOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    subjectId?: Prisma.SortOrder;
    classId?: Prisma.SortOrder;
    isNotRevoke?: Prisma.SortOrder;
};
export type StudentSubjectWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.StudentSubjectWhereInput | Prisma.StudentSubjectWhereInput[];
    OR?: Prisma.StudentSubjectWhereInput[];
    NOT?: Prisma.StudentSubjectWhereInput | Prisma.StudentSubjectWhereInput[];
    studentId?: Prisma.IntFilter<"StudentSubject"> | number;
    subjectId?: Prisma.IntFilter<"StudentSubject"> | number;
    classId?: Prisma.IntFilter<"StudentSubject"> | number;
    isNotRevoke?: Prisma.BoolFilter<"StudentSubject"> | boolean;
}, "id">;
export type StudentSubjectOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    subjectId?: Prisma.SortOrder;
    classId?: Prisma.SortOrder;
    isNotRevoke?: Prisma.SortOrder;
    _count?: Prisma.StudentSubjectCountOrderByAggregateInput;
    _avg?: Prisma.StudentSubjectAvgOrderByAggregateInput;
    _max?: Prisma.StudentSubjectMaxOrderByAggregateInput;
    _min?: Prisma.StudentSubjectMinOrderByAggregateInput;
    _sum?: Prisma.StudentSubjectSumOrderByAggregateInput;
};
export type StudentSubjectScalarWhereWithAggregatesInput = {
    AND?: Prisma.StudentSubjectScalarWhereWithAggregatesInput | Prisma.StudentSubjectScalarWhereWithAggregatesInput[];
    OR?: Prisma.StudentSubjectScalarWhereWithAggregatesInput[];
    NOT?: Prisma.StudentSubjectScalarWhereWithAggregatesInput | Prisma.StudentSubjectScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"StudentSubject"> | number;
    studentId?: Prisma.IntWithAggregatesFilter<"StudentSubject"> | number;
    subjectId?: Prisma.IntWithAggregatesFilter<"StudentSubject"> | number;
    classId?: Prisma.IntWithAggregatesFilter<"StudentSubject"> | number;
    isNotRevoke?: Prisma.BoolWithAggregatesFilter<"StudentSubject"> | boolean;
};
export type StudentSubjectCreateInput = {
    studentId: number;
    subjectId: number;
    classId: number;
    isNotRevoke?: boolean;
};
export type StudentSubjectUncheckedCreateInput = {
    id?: number;
    studentId: number;
    subjectId: number;
    classId: number;
    isNotRevoke?: boolean;
};
export type StudentSubjectUpdateInput = {
    studentId?: Prisma.IntFieldUpdateOperationsInput | number;
    subjectId?: Prisma.IntFieldUpdateOperationsInput | number;
    classId?: Prisma.IntFieldUpdateOperationsInput | number;
    isNotRevoke?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type StudentSubjectUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    studentId?: Prisma.IntFieldUpdateOperationsInput | number;
    subjectId?: Prisma.IntFieldUpdateOperationsInput | number;
    classId?: Prisma.IntFieldUpdateOperationsInput | number;
    isNotRevoke?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type StudentSubjectCreateManyInput = {
    id?: number;
    studentId: number;
    subjectId: number;
    classId: number;
    isNotRevoke?: boolean;
};
export type StudentSubjectUpdateManyMutationInput = {
    studentId?: Prisma.IntFieldUpdateOperationsInput | number;
    subjectId?: Prisma.IntFieldUpdateOperationsInput | number;
    classId?: Prisma.IntFieldUpdateOperationsInput | number;
    isNotRevoke?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type StudentSubjectUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    studentId?: Prisma.IntFieldUpdateOperationsInput | number;
    subjectId?: Prisma.IntFieldUpdateOperationsInput | number;
    classId?: Prisma.IntFieldUpdateOperationsInput | number;
    isNotRevoke?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type StudentSubjectCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    subjectId?: Prisma.SortOrder;
    classId?: Prisma.SortOrder;
    isNotRevoke?: Prisma.SortOrder;
};
export type StudentSubjectAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    subjectId?: Prisma.SortOrder;
    classId?: Prisma.SortOrder;
};
export type StudentSubjectMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    subjectId?: Prisma.SortOrder;
    classId?: Prisma.SortOrder;
    isNotRevoke?: Prisma.SortOrder;
};
export type StudentSubjectMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    subjectId?: Prisma.SortOrder;
    classId?: Prisma.SortOrder;
    isNotRevoke?: Prisma.SortOrder;
};
export type StudentSubjectSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    studentId?: Prisma.SortOrder;
    subjectId?: Prisma.SortOrder;
    classId?: Prisma.SortOrder;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type StudentSubjectSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    studentId?: boolean;
    subjectId?: boolean;
    classId?: boolean;
    isNotRevoke?: boolean;
}, ExtArgs["result"]["studentSubject"]>;
export type StudentSubjectSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    studentId?: boolean;
    subjectId?: boolean;
    classId?: boolean;
    isNotRevoke?: boolean;
}, ExtArgs["result"]["studentSubject"]>;
export type StudentSubjectSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    studentId?: boolean;
    subjectId?: boolean;
    classId?: boolean;
    isNotRevoke?: boolean;
}, ExtArgs["result"]["studentSubject"]>;
export type StudentSubjectSelectScalar = {
    id?: boolean;
    studentId?: boolean;
    subjectId?: boolean;
    classId?: boolean;
    isNotRevoke?: boolean;
};
export type StudentSubjectOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "studentId" | "subjectId" | "classId" | "isNotRevoke", ExtArgs["result"]["studentSubject"]>;
export type $StudentSubjectPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "StudentSubject";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        studentId: number;
        subjectId: number;
        classId: number;
        isNotRevoke: boolean;
    }, ExtArgs["result"]["studentSubject"]>;
    composites: {};
};
export type StudentSubjectGetPayload<S extends boolean | null | undefined | StudentSubjectDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$StudentSubjectPayload, S>;
export type StudentSubjectCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<StudentSubjectFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: StudentSubjectCountAggregateInputType | true;
};
export interface StudentSubjectDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['StudentSubject'];
        meta: {
            name: 'StudentSubject';
        };
    };
    /**
     * Find zero or one StudentSubject that matches the filter.
     * @param {StudentSubjectFindUniqueArgs} args - Arguments to find a StudentSubject
     * @example
     * // Get one StudentSubject
     * const studentSubject = await prisma.studentSubject.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StudentSubjectFindUniqueArgs>(args: Prisma.SelectSubset<T, StudentSubjectFindUniqueArgs<ExtArgs>>): Prisma.Prisma__StudentSubjectClient<runtime.Types.Result.GetResult<Prisma.$StudentSubjectPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one StudentSubject that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {StudentSubjectFindUniqueOrThrowArgs} args - Arguments to find a StudentSubject
     * @example
     * // Get one StudentSubject
     * const studentSubject = await prisma.studentSubject.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StudentSubjectFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, StudentSubjectFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__StudentSubjectClient<runtime.Types.Result.GetResult<Prisma.$StudentSubjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first StudentSubject that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentSubjectFindFirstArgs} args - Arguments to find a StudentSubject
     * @example
     * // Get one StudentSubject
     * const studentSubject = await prisma.studentSubject.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StudentSubjectFindFirstArgs>(args?: Prisma.SelectSubset<T, StudentSubjectFindFirstArgs<ExtArgs>>): Prisma.Prisma__StudentSubjectClient<runtime.Types.Result.GetResult<Prisma.$StudentSubjectPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first StudentSubject that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentSubjectFindFirstOrThrowArgs} args - Arguments to find a StudentSubject
     * @example
     * // Get one StudentSubject
     * const studentSubject = await prisma.studentSubject.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StudentSubjectFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, StudentSubjectFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__StudentSubjectClient<runtime.Types.Result.GetResult<Prisma.$StudentSubjectPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more StudentSubjects that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentSubjectFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all StudentSubjects
     * const studentSubjects = await prisma.studentSubject.findMany()
     *
     * // Get first 10 StudentSubjects
     * const studentSubjects = await prisma.studentSubject.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const studentSubjectWithIdOnly = await prisma.studentSubject.findMany({ select: { id: true } })
     *
     */
    findMany<T extends StudentSubjectFindManyArgs>(args?: Prisma.SelectSubset<T, StudentSubjectFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentSubjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a StudentSubject.
     * @param {StudentSubjectCreateArgs} args - Arguments to create a StudentSubject.
     * @example
     * // Create one StudentSubject
     * const StudentSubject = await prisma.studentSubject.create({
     *   data: {
     *     // ... data to create a StudentSubject
     *   }
     * })
     *
     */
    create<T extends StudentSubjectCreateArgs>(args: Prisma.SelectSubset<T, StudentSubjectCreateArgs<ExtArgs>>): Prisma.Prisma__StudentSubjectClient<runtime.Types.Result.GetResult<Prisma.$StudentSubjectPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many StudentSubjects.
     * @param {StudentSubjectCreateManyArgs} args - Arguments to create many StudentSubjects.
     * @example
     * // Create many StudentSubjects
     * const studentSubject = await prisma.studentSubject.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends StudentSubjectCreateManyArgs>(args?: Prisma.SelectSubset<T, StudentSubjectCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many StudentSubjects and returns the data saved in the database.
     * @param {StudentSubjectCreateManyAndReturnArgs} args - Arguments to create many StudentSubjects.
     * @example
     * // Create many StudentSubjects
     * const studentSubject = await prisma.studentSubject.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many StudentSubjects and only return the `id`
     * const studentSubjectWithIdOnly = await prisma.studentSubject.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends StudentSubjectCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, StudentSubjectCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentSubjectPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a StudentSubject.
     * @param {StudentSubjectDeleteArgs} args - Arguments to delete one StudentSubject.
     * @example
     * // Delete one StudentSubject
     * const StudentSubject = await prisma.studentSubject.delete({
     *   where: {
     *     // ... filter to delete one StudentSubject
     *   }
     * })
     *
     */
    delete<T extends StudentSubjectDeleteArgs>(args: Prisma.SelectSubset<T, StudentSubjectDeleteArgs<ExtArgs>>): Prisma.Prisma__StudentSubjectClient<runtime.Types.Result.GetResult<Prisma.$StudentSubjectPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one StudentSubject.
     * @param {StudentSubjectUpdateArgs} args - Arguments to update one StudentSubject.
     * @example
     * // Update one StudentSubject
     * const studentSubject = await prisma.studentSubject.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends StudentSubjectUpdateArgs>(args: Prisma.SelectSubset<T, StudentSubjectUpdateArgs<ExtArgs>>): Prisma.Prisma__StudentSubjectClient<runtime.Types.Result.GetResult<Prisma.$StudentSubjectPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more StudentSubjects.
     * @param {StudentSubjectDeleteManyArgs} args - Arguments to filter StudentSubjects to delete.
     * @example
     * // Delete a few StudentSubjects
     * const { count } = await prisma.studentSubject.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends StudentSubjectDeleteManyArgs>(args?: Prisma.SelectSubset<T, StudentSubjectDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more StudentSubjects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentSubjectUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many StudentSubjects
     * const studentSubject = await prisma.studentSubject.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends StudentSubjectUpdateManyArgs>(args: Prisma.SelectSubset<T, StudentSubjectUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more StudentSubjects and returns the data updated in the database.
     * @param {StudentSubjectUpdateManyAndReturnArgs} args - Arguments to update many StudentSubjects.
     * @example
     * // Update many StudentSubjects
     * const studentSubject = await prisma.studentSubject.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more StudentSubjects and only return the `id`
     * const studentSubjectWithIdOnly = await prisma.studentSubject.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends StudentSubjectUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, StudentSubjectUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StudentSubjectPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one StudentSubject.
     * @param {StudentSubjectUpsertArgs} args - Arguments to update or create a StudentSubject.
     * @example
     * // Update or create a StudentSubject
     * const studentSubject = await prisma.studentSubject.upsert({
     *   create: {
     *     // ... data to create a StudentSubject
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the StudentSubject we want to update
     *   }
     * })
     */
    upsert<T extends StudentSubjectUpsertArgs>(args: Prisma.SelectSubset<T, StudentSubjectUpsertArgs<ExtArgs>>): Prisma.Prisma__StudentSubjectClient<runtime.Types.Result.GetResult<Prisma.$StudentSubjectPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of StudentSubjects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentSubjectCountArgs} args - Arguments to filter StudentSubjects to count.
     * @example
     * // Count the number of StudentSubjects
     * const count = await prisma.studentSubject.count({
     *   where: {
     *     // ... the filter for the StudentSubjects we want to count
     *   }
     * })
    **/
    count<T extends StudentSubjectCountArgs>(args?: Prisma.Subset<T, StudentSubjectCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], StudentSubjectCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a StudentSubject.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentSubjectAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StudentSubjectAggregateArgs>(args: Prisma.Subset<T, StudentSubjectAggregateArgs>): Prisma.PrismaPromise<GetStudentSubjectAggregateType<T>>;
    /**
     * Group by StudentSubject.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentSubjectGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends StudentSubjectGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: StudentSubjectGroupByArgs['orderBy'];
    } : {
        orderBy?: StudentSubjectGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, StudentSubjectGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentSubjectGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the StudentSubject model
     */
    readonly fields: StudentSubjectFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for StudentSubject.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__StudentSubjectClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the StudentSubject model
 */
export interface StudentSubjectFieldRefs {
    readonly id: Prisma.FieldRef<"StudentSubject", 'Int'>;
    readonly studentId: Prisma.FieldRef<"StudentSubject", 'Int'>;
    readonly subjectId: Prisma.FieldRef<"StudentSubject", 'Int'>;
    readonly classId: Prisma.FieldRef<"StudentSubject", 'Int'>;
    readonly isNotRevoke: Prisma.FieldRef<"StudentSubject", 'Boolean'>;
}
/**
 * StudentSubject findUnique
 */
export type StudentSubjectFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSubject
     */
    select?: Prisma.StudentSubjectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StudentSubject
     */
    omit?: Prisma.StudentSubjectOmit<ExtArgs> | null;
    /**
     * Filter, which StudentSubject to fetch.
     */
    where: Prisma.StudentSubjectWhereUniqueInput;
};
/**
 * StudentSubject findUniqueOrThrow
 */
export type StudentSubjectFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSubject
     */
    select?: Prisma.StudentSubjectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StudentSubject
     */
    omit?: Prisma.StudentSubjectOmit<ExtArgs> | null;
    /**
     * Filter, which StudentSubject to fetch.
     */
    where: Prisma.StudentSubjectWhereUniqueInput;
};
/**
 * StudentSubject findFirst
 */
export type StudentSubjectFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSubject
     */
    select?: Prisma.StudentSubjectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StudentSubject
     */
    omit?: Prisma.StudentSubjectOmit<ExtArgs> | null;
    /**
     * Filter, which StudentSubject to fetch.
     */
    where?: Prisma.StudentSubjectWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of StudentSubjects to fetch.
     */
    orderBy?: Prisma.StudentSubjectOrderByWithRelationInput | Prisma.StudentSubjectOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for StudentSubjects.
     */
    cursor?: Prisma.StudentSubjectWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` StudentSubjects from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` StudentSubjects.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of StudentSubjects.
     */
    distinct?: Prisma.StudentSubjectScalarFieldEnum | Prisma.StudentSubjectScalarFieldEnum[];
};
/**
 * StudentSubject findFirstOrThrow
 */
export type StudentSubjectFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSubject
     */
    select?: Prisma.StudentSubjectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StudentSubject
     */
    omit?: Prisma.StudentSubjectOmit<ExtArgs> | null;
    /**
     * Filter, which StudentSubject to fetch.
     */
    where?: Prisma.StudentSubjectWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of StudentSubjects to fetch.
     */
    orderBy?: Prisma.StudentSubjectOrderByWithRelationInput | Prisma.StudentSubjectOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for StudentSubjects.
     */
    cursor?: Prisma.StudentSubjectWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` StudentSubjects from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` StudentSubjects.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of StudentSubjects.
     */
    distinct?: Prisma.StudentSubjectScalarFieldEnum | Prisma.StudentSubjectScalarFieldEnum[];
};
/**
 * StudentSubject findMany
 */
export type StudentSubjectFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSubject
     */
    select?: Prisma.StudentSubjectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StudentSubject
     */
    omit?: Prisma.StudentSubjectOmit<ExtArgs> | null;
    /**
     * Filter, which StudentSubjects to fetch.
     */
    where?: Prisma.StudentSubjectWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of StudentSubjects to fetch.
     */
    orderBy?: Prisma.StudentSubjectOrderByWithRelationInput | Prisma.StudentSubjectOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing StudentSubjects.
     */
    cursor?: Prisma.StudentSubjectWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` StudentSubjects from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` StudentSubjects.
     */
    skip?: number;
    distinct?: Prisma.StudentSubjectScalarFieldEnum | Prisma.StudentSubjectScalarFieldEnum[];
};
/**
 * StudentSubject create
 */
export type StudentSubjectCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSubject
     */
    select?: Prisma.StudentSubjectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StudentSubject
     */
    omit?: Prisma.StudentSubjectOmit<ExtArgs> | null;
    /**
     * The data needed to create a StudentSubject.
     */
    data: Prisma.XOR<Prisma.StudentSubjectCreateInput, Prisma.StudentSubjectUncheckedCreateInput>;
};
/**
 * StudentSubject createMany
 */
export type StudentSubjectCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many StudentSubjects.
     */
    data: Prisma.StudentSubjectCreateManyInput | Prisma.StudentSubjectCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * StudentSubject createManyAndReturn
 */
export type StudentSubjectCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSubject
     */
    select?: Prisma.StudentSubjectSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the StudentSubject
     */
    omit?: Prisma.StudentSubjectOmit<ExtArgs> | null;
    /**
     * The data used to create many StudentSubjects.
     */
    data: Prisma.StudentSubjectCreateManyInput | Prisma.StudentSubjectCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * StudentSubject update
 */
export type StudentSubjectUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSubject
     */
    select?: Prisma.StudentSubjectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StudentSubject
     */
    omit?: Prisma.StudentSubjectOmit<ExtArgs> | null;
    /**
     * The data needed to update a StudentSubject.
     */
    data: Prisma.XOR<Prisma.StudentSubjectUpdateInput, Prisma.StudentSubjectUncheckedUpdateInput>;
    /**
     * Choose, which StudentSubject to update.
     */
    where: Prisma.StudentSubjectWhereUniqueInput;
};
/**
 * StudentSubject updateMany
 */
export type StudentSubjectUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update StudentSubjects.
     */
    data: Prisma.XOR<Prisma.StudentSubjectUpdateManyMutationInput, Prisma.StudentSubjectUncheckedUpdateManyInput>;
    /**
     * Filter which StudentSubjects to update
     */
    where?: Prisma.StudentSubjectWhereInput;
    /**
     * Limit how many StudentSubjects to update.
     */
    limit?: number;
};
/**
 * StudentSubject updateManyAndReturn
 */
export type StudentSubjectUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSubject
     */
    select?: Prisma.StudentSubjectSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the StudentSubject
     */
    omit?: Prisma.StudentSubjectOmit<ExtArgs> | null;
    /**
     * The data used to update StudentSubjects.
     */
    data: Prisma.XOR<Prisma.StudentSubjectUpdateManyMutationInput, Prisma.StudentSubjectUncheckedUpdateManyInput>;
    /**
     * Filter which StudentSubjects to update
     */
    where?: Prisma.StudentSubjectWhereInput;
    /**
     * Limit how many StudentSubjects to update.
     */
    limit?: number;
};
/**
 * StudentSubject upsert
 */
export type StudentSubjectUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSubject
     */
    select?: Prisma.StudentSubjectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StudentSubject
     */
    omit?: Prisma.StudentSubjectOmit<ExtArgs> | null;
    /**
     * The filter to search for the StudentSubject to update in case it exists.
     */
    where: Prisma.StudentSubjectWhereUniqueInput;
    /**
     * In case the StudentSubject found by the `where` argument doesn't exist, create a new StudentSubject with this data.
     */
    create: Prisma.XOR<Prisma.StudentSubjectCreateInput, Prisma.StudentSubjectUncheckedCreateInput>;
    /**
     * In case the StudentSubject was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.StudentSubjectUpdateInput, Prisma.StudentSubjectUncheckedUpdateInput>;
};
/**
 * StudentSubject delete
 */
export type StudentSubjectDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSubject
     */
    select?: Prisma.StudentSubjectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StudentSubject
     */
    omit?: Prisma.StudentSubjectOmit<ExtArgs> | null;
    /**
     * Filter which StudentSubject to delete.
     */
    where: Prisma.StudentSubjectWhereUniqueInput;
};
/**
 * StudentSubject deleteMany
 */
export type StudentSubjectDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which StudentSubjects to delete
     */
    where?: Prisma.StudentSubjectWhereInput;
    /**
     * Limit how many StudentSubjects to delete.
     */
    limit?: number;
};
/**
 * StudentSubject without action
 */
export type StudentSubjectDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentSubject
     */
    select?: Prisma.StudentSubjectSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the StudentSubject
     */
    omit?: Prisma.StudentSubjectOmit<ExtArgs> | null;
};
export {};
//# sourceMappingURL=StudentSubject.d.ts.map